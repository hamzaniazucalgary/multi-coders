'use client';

import { useRef, useEffect, useState } from 'react';
import type { ChatMessage } from '@/hooks/useRoom';
import type { ParticipantInfo } from '@/types';

interface ChatPanelProps {
  messages: ChatMessage[];
  participants: ParticipantInfo[];
  currentUserId: string;
  onSendMessage: (text: string) => void;
}

export default function ChatPanel({
  messages,
  participants,
  onSendMessage,
}: ChatPanelProps) {
  const [text, setText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function getParticipantColor(pid: string): string {
    return participants.find((p) => p.id === pid)?.color || '#888';
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setText('');
  }

  return (
    <div className="flex flex-col h-full">
      <h3 className="text-xs font-medium text-gray-500 uppercase px-3 py-2 border-b border-gray-800 shrink-0">
        Chat
      </h3>

      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2 min-h-0">
        {messages.length === 0 && (
          <p className="text-xs text-gray-600 text-center mt-4">No messages yet</p>
        )}
        {messages.map((msg, i) => (
          <div key={i} className="text-xs">
            <span style={{ color: getParticipantColor(msg.participant_id) }} className="font-medium">
              {msg.nickname}
            </span>
            <span className="text-gray-600 ml-1">
              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <p className="text-gray-300 mt-0.5 break-words">{msg.text}</p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-2 border-t border-gray-800 shrink-0">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          maxLength={500}
          className="w-full px-3 py-1.5 bg-gray-800 border border-gray-700 rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
      </form>
    </div>
  );
}
