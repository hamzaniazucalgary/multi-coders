'use client';

import dynamic from 'next/dynamic';
import type { Language, TestCaseResult } from '@/types';
import ResultsPanel from './ResultsPanel';

const MonacoEditor = dynamic(() => import('@monaco-editor/react').then(mod => mod.default), {
  ssr: false,
  loading: () => <div className="h-64 bg-gray-900 animate-pulse" />,
});

interface UserEditorProps {
  code: string;
  language: Language;
  isRunning: boolean;
  results: TestCaseResult[] | null;
  onCodeChange: (value: string) => void;
  onLanguageChange: (language: Language) => void;
  onRun: () => void;
}

const MONACO_LANGUAGE_MAP: Record<Language, string> = {
  python: 'python',
  javascript: 'javascript',
  go: 'go',
};

export default function UserEditor({
  code,
  language,
  isRunning,
  results,
  onCodeChange,
  onLanguageChange,
  onRun,
}: UserEditorProps) {
  return (
    <div>
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium">Your Code</span>
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs focus:outline-none focus:border-blue-500"
          >
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="go">Go</option>
          </select>
        </div>
        <button
          onClick={onRun}
          disabled={isRunning}
          className="px-4 py-1 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded transition-colors"
        >
          {isRunning ? 'Running...' : 'Run'}
        </button>
      </div>

      <MonacoEditor
        height="300px"
        language={MONACO_LANGUAGE_MAP[language]}
        value={code}
        onChange={(value) => onCodeChange(value || '')}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          wordWrap: 'on',
        }}
      />

      {results && <ResultsPanel results={results} />}
    </div>
  );
}
