'use client';

import type { ParticipantInfo } from '@/types';

interface ParticipantListProps {
  participants: ParticipantInfo[];
  currentUserId: string;
}

export default function ParticipantList({ participants, currentUserId }: ParticipantListProps) {
  return (
    <div className="p-3 border-b border-gray-800">
      <h3 className="text-xs font-medium text-gray-500 uppercase mb-2">Participants</h3>
      {participants.length === 0 ? (
        <p className="text-sm text-gray-500">No one here yet</p>
      ) : (
        <div className="space-y-1">
          {participants.map((p) => (
            <div key={p.id} className="flex items-center gap-2 text-sm">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${p.is_online ? '' : 'opacity-40'}`}
                style={{ backgroundColor: p.color }}
              />
              <span className={`truncate ${!p.is_online ? 'text-gray-500' : ''}`}>
                {p.nickname}
                {p.id === currentUserId && (
                  <span className="text-gray-500 text-xs ml-1">(you)</span>
                )}
              </span>
              {!p.is_online && (
                <span className="text-xs text-gray-600 ml-auto shrink-0">offline</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
