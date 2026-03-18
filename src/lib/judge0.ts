import { LANGUAGE_IDS, type Language, type TestCase, type TestCaseResult } from '@/types';
import { JUDGE0_CPU_TIME_LIMIT, JUDGE0_MEMORY_LIMIT } from '@/constants';

const JUDGE0_API_URL = process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com';
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || '';
const JUDGE0_API_HOST = process.env.JUDGE0_API_HOST || 'judge0-ce.p.rapidapi.com';

interface Judge0Response {
  status: { id: number; description: string };
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  time: string | null;
  memory: number | null;
}

// Circuit breaker state
let failureCount = 0;
let circuitOpenUntil = 0;
const CIRCUIT_BREAKER_THRESHOLD = 3;
const CIRCUIT_BREAKER_TIMEOUT = 30_000; // 30 seconds

function toBase64(str: string): string {
  return Buffer.from(str).toString('base64');
}

async function submitToJudge0(
  sourceCode: string,
  languageId: number,
  stdin: string,
  expectedOutput: string
): Promise<Judge0Response> {
  // Check circuit breaker
  if (failureCount >= CIRCUIT_BREAKER_THRESHOLD && Date.now() < circuitOpenUntil) {
    throw new Error('Execution service unavailable, try again in 30s');
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (JUDGE0_API_KEY) {
    headers['X-RapidAPI-Key'] = JUDGE0_API_KEY;
    headers['X-RapidAPI-Host'] = JUDGE0_API_HOST;
  }

  const response = await fetch(`${JUDGE0_API_URL}/submissions?base64_encoded=true&wait=true`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      source_code: toBase64(sourceCode),
      language_id: languageId,
      stdin: toBase64(stdin),
      expected_output: toBase64(expectedOutput),
      cpu_time_limit: JUDGE0_CPU_TIME_LIMIT,
      memory_limit: JUDGE0_MEMORY_LIMIT,
    }),
  });

  if (!response.ok) {
    failureCount++;
    circuitOpenUntil = Date.now() + CIRCUIT_BREAKER_TIMEOUT;
    throw new Error(`Judge0 API error: ${response.status}`);
  }

  // Reset circuit breaker on success
  failureCount = 0;
  return response.json();
}

export async function executeCode(
  sourceCode: string,
  language: Language,
  testCases: TestCase[]
): Promise<TestCaseResult[]> {
  const languageId = LANGUAGE_IDS[language];
  const results: TestCaseResult[] = [];

  for (let i = 0; i < testCases.length; i++) {
    const testCase = testCases[i];
    try {
      const response = await submitToJudge0(
        sourceCode,
        languageId,
        testCase.input,
        testCase.expected_output
      );

      const statusId = response.status.id;
      // Status 3 = Accepted, 4 = Wrong Answer, 5 = TLE, 6+ = Runtime Error
      const passed = statusId === 3;
      const output = response.stdout
        ? Buffer.from(response.stdout, 'base64').toString('utf-8').trim()
        : response.stderr
          ? Buffer.from(response.stderr, 'base64').toString('utf-8').trim()
          : response.compile_output
            ? Buffer.from(response.compile_output, 'base64').toString('utf-8').trim()
            : statusId === 5
              ? 'Time Limit Exceeded'
              : response.status.description;

      results.push({
        test_case_index: i,
        passed,
        output,
        expected: testCase.expected_output,
        runtime_ms: response.time ? Math.round(parseFloat(response.time) * 1000) : 0,
        is_hidden: testCase.is_hidden,
      });
    } catch (error) {
      results.push({
        test_case_index: i,
        passed: false,
        output: error instanceof Error ? error.message : 'Execution failed',
        expected: testCase.expected_output,
        runtime_ms: 0,
        is_hidden: testCase.is_hidden,
      });
    }
  }

  return results;
}
