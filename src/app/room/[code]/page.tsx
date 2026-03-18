'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSocket } from '@/hooks/useSocket';
import { useRoom } from '@/hooks/useRoom';
import { useCodeSync } from '@/hooks/useCodeSync';
import RoomHeader from '@/components/room/RoomHeader';
import ProblemDescription from '@/components/room/ProblemDescription';
import UserEditor from '@/components/editor/UserEditor';
import PeerEditor from '@/components/editor/PeerEditor';
import ChatPanel from '@/components/chat/ChatPanel';
import ParticipantList from '@/components/room/ParticipantList';
import ReconnectBanner from '@/components/ui/ReconnectBanner';
import type { Problem, Language, TestCaseResult, ProblemListItem } from '@/types';

export default function RoomPage() {
  const router = useRouter();
  const params = useParams();
  const code = params.code as string;

  const [participantId, setParticipantId] = useState<string>('');
  const [nickname, setNickname] = useState<string>('');
  const [problem, setProblem] = useState<Problem | null>(null);
  const [problems, setProblems] = useState<ProblemListItem[]>([]);
  const [language, setLanguage] = useState<Language>('python');
  const [userCode, setUserCode] = useState<string>('');
  const [userResults, setUserResults] = useState<TestCaseResult[] | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const { socket, isConnected } = useSocket();
  const roomState = useRoom(socket, code, participantId);
  const { sendCodeUpdate, sendLanguageChange } = useCodeSync(socket);

  // Check if user has joined
  useEffect(() => {
    const pid = sessionStorage.getItem(`participant_${code}`);
    const nick = sessionStorage.getItem(`nickname_${code}`);
    if (!pid || !nick) {
      router.replace(`/room/${code}/join`);
      return;
    }

    setParticipantId(pid);
    setNickname(nick);
  }, [code, router]);

  // Join room via WebSocket
  useEffect(() => {
    if (!socket || !participantId || !isConnected) return;

    socket.emit('ws:join_room', {
      room_code: code,
      participant_id: participantId,
      nickname,
    });
  }, [socket, participantId, nickname, code, isConnected]);

  // Fetch problems list
  useEffect(() => {
    fetch('/api/problems')
      .then((res) => res.json())
      .then(setProblems)
      .catch(console.error);
  }, []);

  // Fetch room details (including current problem) as initial state
  useEffect(() => {
    fetch(`/api/rooms/${code}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.problem) {
          setProblem((current) => current ?? data.problem);
        }
      })
      .catch(console.error);
  }, [code]);

  // Listen for problem changes from WebSocket (snapshot or broadcast)
  // This always takes priority as it's the latest state
  useEffect(() => {
    if (roomState.problem) {
      setProblem(roomState.problem);
    }
  }, [roomState.problem]);

  // Set starter code when problem or language changes
  useEffect(() => {
    if (problem) {
      const starterCode = (problem.starter_code as unknown as Record<string, string>)[language] || '';
      setUserCode(starterCode);
    }
  }, [problem, language]);

  function handleCodeChange(value: string) {
    setUserCode(value);
    sendCodeUpdate(value, language);
  }

  function handleLanguageChange(newLang: Language) {
    setLanguage(newLang);
    sendLanguageChange(newLang);
    if (problem) {
      const starterCode = (problem.starter_code as unknown as Record<string, string>)[newLang] || '';
      setUserCode(starterCode);
    }
  }

  async function handleProblemChange(problemId: string) {
    try {
      const res = await fetch(`/api/rooms/${code}/problem`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem_id: problemId }),
      });
      if (res.ok) {
        const data = await res.json();
        setProblem(data.problem);
        // Broadcast to all participants via WebSocket
        if (socket) {
          socket.emit('ws:problem_change', { problem: data.problem });
        }
      }
    } catch (error) {
      console.error('Failed to change problem:', error);
    }
  }

  async function handleRunCode() {
    if (!problem || isRunning) return;

    setIsRunning(true);
    setUserResults(null);

    try {
      const res = await fetch(`/api/rooms/${code}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participant_id: participantId,
          language,
          code: userCode,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setUserResults(data.results);
      } else {
        setUserResults([{
          test_case_index: 0,
          passed: false,
          output: data.error || 'Execution failed',
          expected: '',
          runtime_ms: 0,
          is_hidden: false,
        }]);
      }
    } catch {
      setUserResults([{
        test_case_index: 0,
        passed: false,
        output: 'Network error — could not reach server',
        expected: '',
        runtime_ms: 0,
        is_hidden: false,
      }]);
    } finally {
      setIsRunning(false);
    }
  }

  // Get peers (everyone except current user)
  const peers = roomState.participants.filter((p) => p.id !== participantId);

  if (!participantId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <RoomHeader
        roomCode={code}
        problem={problem}
        problems={problems}
        participantCount={roomState.participants.length}
        isConnected={isConnected}
        onProblemChange={handleProblemChange}
      />
      <ReconnectBanner isConnected={isConnected} />

      <div className="flex-1 flex overflow-hidden">
        {/* Left panel: Problem + Editor + Peer Editors */}
        <div className="flex-1 flex flex-col overflow-y-auto min-w-0 border-r border-gray-800">
          {problem && (
            <ProblemDescription problem={problem} />
          )}

          <div className="border-t border-gray-800">
            <UserEditor
              code={userCode}
              language={language}
              isRunning={isRunning}
              results={userResults}
              onCodeChange={handleCodeChange}
              onLanguageChange={handleLanguageChange}
              onRun={handleRunCode}
            />
          </div>

          {/* Peer editors */}
          {peers.map((peer) => (
            <div key={peer.id} className="border-t border-gray-800">
              <PeerEditor
                participant={peer}
                code={roomState.codes[peer.id] || ''}
                language={roomState.languages[peer.id] || 'python'}
                results={roomState.results[peer.id] || null}
              />
            </div>
          ))}
        </div>

        {/* Right panel: Participants + Chat */}
        <div className="w-72 flex flex-col border-l border-gray-800 shrink-0">
          <ParticipantList
            participants={roomState.participants}
            currentUserId={participantId}
          />
          <div className="flex-1 min-h-0">
            <ChatPanel
              messages={roomState.chatMessages}
              participants={roomState.participants}
              currentUserId={participantId}
              onSendMessage={roomState.sendChatMessage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
