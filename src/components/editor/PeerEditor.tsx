'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import type { ParticipantInfo, Language, TestCaseResult } from '@/types';
import ResultsPanel from './ResultsPanel';

const MonacoEditor = dynamic(() => import('@monaco-editor/react').then(mod => mod.default), {
  ssr: false,
  loading: () => <div className="h-32 bg-gray-900 animate-pulse" />,
});

interface PeerEditorProps {
  participant: ParticipantInfo;
  code: string;
  language: Language;
  results: TestCaseResult[] | null;
}

const MONACO_LANGUAGE_MAP: Record<Language, string> = {
  python: 'python',
  javascript: 'javascript',
  go: 'go',
};

export default function PeerEditor({ participant, code, language, results }: PeerEditorProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-800/50 transition-colors"
      >
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: participant.color }}
        />
        <span className="text-sm font-medium">{participant.nickname}&apos;s Code</span>
        <span className="text-xs text-gray-500 ml-1">[{language}]</span>
        <span className="text-gray-500 text-xs ml-auto">
          {expanded ? 'Collapse' : 'Expand'}
        </span>
      </button>

      {expanded && (
        <>
          <MonacoEditor
            height="200px"
            language={MONACO_LANGUAGE_MAP[language]}
            value={code}
            theme="vs-dark"
            options={{
              readOnly: true,
              minimap: { enabled: false },
              lineNumbers: 'off',
              scrollBeyondLastLine: false,
              folding: false,
              renderLineHighlight: 'none',
              overviewRulerLanes: 0,
              hideCursorInOverviewRuler: true,
              contextmenu: false,
              automaticLayout: true,
              fontSize: 13,
              wordWrap: 'on',
            }}
          />
          {results && <ResultsPanel results={results} />}
        </>
      )}
    </div>
  );
}
