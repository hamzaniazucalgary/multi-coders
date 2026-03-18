'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Problem } from '@/types';

interface ProblemDescriptionProps {
  problem: Problem;
}

export default function ProblemDescription({ problem }: ProblemDescriptionProps) {
  const [collapsed, setCollapsed] = useState(false);

  const difficultyColor =
    problem.difficulty === 'easy' ? 'text-green-400' :
    problem.difficulty === 'medium' ? 'text-yellow-400' :
    'text-red-400';

  return (
    <div className="border-b border-gray-800">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-4 py-2 hover:bg-gray-800/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm">{problem.title}</span>
          <span className={`text-xs ${difficultyColor}`}>
            {problem.difficulty}
          </span>
        </div>
        <span className="text-gray-500 text-xs">{collapsed ? 'Show' : 'Hide'}</span>
      </button>

      {!collapsed && (
        <div className="px-4 pb-4 prose prose-invert prose-sm max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {problem.description}
          </ReactMarkdown>

          {(problem.examples as { input: string; output: string; explanation?: string }[]).map(
            (example, i) => (
              <div key={i} className="mt-3 bg-gray-800 rounded p-3 text-sm">
                <div className="font-medium text-gray-300 mb-1">Example {i + 1}:</div>
                <div>
                  <span className="text-gray-400">Input: </span>
                  <code className="text-gray-200">{example.input}</code>
                </div>
                <div>
                  <span className="text-gray-400">Output: </span>
                  <code className="text-gray-200">{example.output}</code>
                </div>
                {example.explanation && (
                  <div className="mt-1 text-gray-400">
                    <span>Explanation: </span>
                    {example.explanation}
                  </div>
                )}
              </div>
            )
          )}

          {problem.constraints.length > 0 && (
            <div className="mt-3">
              <div className="font-medium text-gray-300 text-sm mb-1">Constraints:</div>
              <ul className="list-disc list-inside text-sm text-gray-400">
                {problem.constraints.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
