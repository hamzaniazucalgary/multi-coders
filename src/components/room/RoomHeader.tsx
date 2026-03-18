'use client';

import type { Problem, ProblemListItem } from '@/types';

interface RoomHeaderProps {
  roomCode: string;
  problem: Problem | null;
  problems: ProblemListItem[];
  participantCount: number;
  isConnected: boolean;
  onProblemChange: (problemId: string) => void;
}

export default function RoomHeader({
  roomCode,
  problem,
  problems,
  participantCount,
  isConnected,
  onProblemChange,
}: RoomHeaderProps) {
  return (
    <header className="h-12 flex items-center justify-between px-4 bg-gray-900 border-b border-gray-800 shrink-0">
      <div className="flex items-center gap-4">
        <span className="font-bold text-sm">CodeArena</span>
        <span className="font-mono text-sm text-gray-400">{roomCode}</span>
      </div>

      <div className="flex items-center gap-4">
        <select
          value={problem?.id || ''}
          onChange={(e) => onProblemChange(e.target.value)}
          className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm focus:outline-none focus:border-blue-500"
        >
          <option value="">Select a problem</option>
          {problems.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title} ({p.difficulty})
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span>{participantCount} participant{participantCount !== 1 ? 's' : ''}</span>
          <span
            className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}
            title={isConnected ? 'Connected' : 'Disconnected'}
          />
        </div>
      </div>
    </header>
  );
}
