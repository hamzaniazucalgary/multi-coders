'use client';

import type { TestCaseResult } from '@/types';

interface ResultsPanelProps {
  results: TestCaseResult[];
}

export default function ResultsPanel({ results }: ResultsPanelProps) {
  const passCount = results.filter((r) => r.passed).length;
  const totalCount = results.length;

  return (
    <div className="px-4 py-2 bg-gray-900/50 border-t border-gray-800">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-medium text-gray-400">Results:</span>
        <span className={`text-xs font-medium ${passCount === totalCount ? 'text-green-400' : 'text-yellow-400'}`}>
          {passCount}/{totalCount} passed
        </span>
      </div>
      <div className="space-y-1">
        {results.map((result) => (
          <div key={result.test_case_index} className="flex items-start gap-2 text-xs">
            <span className={result.passed ? 'text-green-400' : 'text-red-400'}>
              {result.passed ? 'PASS' : 'FAIL'}
            </span>
            <span className="text-gray-500">Test {result.test_case_index + 1}</span>
            {result.runtime_ms > 0 && (
              <span className="text-gray-600">({result.runtime_ms}ms)</span>
            )}
            {!result.passed && !result.is_hidden && (
              <div className="text-gray-400">
                <span className="text-gray-500">Expected:</span> {result.expected}
                {' | '}
                <span className="text-gray-500">Got:</span> {result.output}
              </div>
            )}
            {!result.passed && result.is_hidden && (
              <span className="text-gray-500">Hidden test case</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
