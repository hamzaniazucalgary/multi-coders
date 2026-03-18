'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { MAX_NICKNAME_LENGTH } from '@/constants';

interface RoomInfo {
  code: string;
  participant_count: number;
  problem: { title: string; difficulty: string } | null;
}

export default function JoinRoomPage() {
  const router = useRouter();
  const params = useParams();
  const code = params.code as string;

  const [nickname, setNickname] = useState('');
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState('');
  const [roomInfo, setRoomInfo] = useState<RoomInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if already joined
    const participantId = sessionStorage.getItem(`participant_${code}`);
    if (participantId) {
      router.replace(`/room/${code}`);
      return;
    }

    // Fetch room info
    fetch(`/api/rooms/${code}`)
      .then((res) => {
        if (!res.ok) throw new Error('Room not found');
        return res.json();
      })
      .then((data) => {
        setRoomInfo(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Room not found or expired.');
        setLoading(false);
      });
  }, [code, router]);

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    if (!nickname.trim()) return;

    setJoining(true);
    setError('');

    try {
      const res = await fetch(`/api/rooms/${code}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nickname: nickname.trim() }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to join room');
      }

      const data = await res.json();

      // Store session data
      sessionStorage.setItem(`participant_${code}`, data.participant_id);
      sessionStorage.setItem(`nickname_${code}`, data.nickname);
      sessionStorage.setItem(`color_${code}`, data.color);

      router.push(`/room/${code}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to join room');
    } finally {
      setJoining(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-gray-400">Loading room...</div>
      </main>
    );
  }

  if (!roomInfo && error) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 gap-4">
        <p className="text-red-400">{error}</p>
        <button
          onClick={() => router.push('/')}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
        >
          Go to Home
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-sm w-full space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Join Room</h1>
          <p className="mt-1 text-gray-400 font-mono text-lg">{code}</p>
        </div>

        {roomInfo && (
          <div className="bg-gray-800 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Participants</span>
              <span>{roomInfo.participant_count}/6</span>
            </div>
            {roomInfo.problem && (
              <div className="flex justify-between">
                <span className="text-gray-400">Problem</span>
                <span>
                  {roomInfo.problem.title}{' '}
                  <span className={`text-xs ${
                    roomInfo.problem.difficulty === 'easy' ? 'text-green-400' :
                    roomInfo.problem.difficulty === 'medium' ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    ({roomInfo.problem.difficulty})
                  </span>
                </span>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleJoin} className="space-y-4">
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Your nickname"
            maxLength={MAX_NICKNAME_LENGTH}
            autoFocus
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={joining || !nickname.trim()}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
          >
            {joining ? 'Joining...' : 'Join Room'}
          </button>
        </form>

        {error && <p className="text-red-400 text-sm text-center">{error}</p>}
      </div>
    </main>
  );
}
