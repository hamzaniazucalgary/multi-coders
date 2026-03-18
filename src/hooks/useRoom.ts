'use client';

import { useState, useEffect, useCallback } from 'react';
import type { ParticipantInfo, Problem, RoomSnapshot, TestCaseResult, Language } from '@/types';
import type { Socket } from 'socket.io-client';
import type { ClientEvents, ServerEvents } from '@/types';

type TypedSocket = Socket<ServerEvents, ClientEvents>;

interface RoomState {
  participants: ParticipantInfo[];
  codes: Record<string, string>;
  languages: Record<string, Language>;
  results: Record<string, TestCaseResult[]>;
  problem: Problem | null;
  chatMessages: ChatMessage[];
}

export interface ChatMessage {
  participant_id: string;
  nickname: string;
  text: string;
  timestamp: string;
}

export function useRoom(socket: TypedSocket | null, roomCode: string, participantId: string) {
  const [state, setState] = useState<RoomState>({
    participants: [],
    codes: {},
    languages: {},
    results: {},
    problem: null,
    chatMessages: [],
  });

  useEffect(() => {
    if (!socket) return;

    socket.on('ws:room_snapshot', (snapshot: RoomSnapshot) => {
      setState((prev) => ({
        ...prev,
        participants: snapshot.participants,
        codes: snapshot.codes,
        languages: snapshot.languages,
        results: snapshot.results,
        problem: snapshot.problem,
      }));
    });

    socket.on('ws:participant_joined', (participant: ParticipantInfo) => {
      setState((prev) => ({
        ...prev,
        participants: [...prev.participants.filter((p) => p.id !== participant.id), participant],
      }));
    });

    socket.on('ws:participant_left', ({ participant_id }) => {
      setState((prev) => ({
        ...prev,
        participants: prev.participants.filter((p) => p.id !== participant_id),
      }));
    });

    socket.on('ws:code_sync', ({ participant_id, code, language }) => {
      setState((prev) => ({
        ...prev,
        codes: { ...prev.codes, [participant_id]: code },
        languages: { ...prev.languages, [participant_id]: language },
      }));
    });

    socket.on('ws:run_result', ({ participant_id, results }) => {
      setState((prev) => ({
        ...prev,
        results: { ...prev.results, [participant_id]: results },
      }));
    });

    socket.on('ws:problem_changed', ({ problem }) => {
      setState((prev) => ({
        ...prev,
        problem,
      }));
    });

    socket.on('ws:chat_message', (msg) => {
      setState((prev) => ({
        ...prev,
        chatMessages: [...prev.chatMessages, msg],
      }));
    });

    return () => {
      socket.off('ws:room_snapshot');
      socket.off('ws:participant_joined');
      socket.off('ws:participant_left');
      socket.off('ws:code_sync');
      socket.off('ws:run_result');
      socket.off('ws:problem_changed');
      socket.off('ws:chat_message');
    };
  }, [socket, roomCode, participantId]);

  const sendChatMessage = useCallback(
    (text: string) => {
      if (socket) {
        socket.emit('ws:chat_message', { text });
      }
    },
    [socket]
  );

  return { ...state, sendChatMessage };
}
