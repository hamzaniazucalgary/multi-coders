'use client';

import { useCallback, useRef } from 'react';
import { CODE_DEBOUNCE_MS } from '@/constants';
import type { Language } from '@/types';
import type { Socket } from 'socket.io-client';
import type { ClientEvents, ServerEvents } from '@/types';

type TypedSocket = Socket<ServerEvents, ClientEvents>;

export function useCodeSync(socket: TypedSocket | null) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sendCodeUpdate = useCallback(
    (code: string, language: Language) => {
      if (!socket) return;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => {
        socket.emit('ws:code_update', { code, language });
      }, CODE_DEBOUNCE_MS);
    },
    [socket]
  );

  const sendLanguageChange = useCallback(
    (language: Language) => {
      if (!socket) return;
      socket.emit('ws:language_change', { language });
    },
    [socket]
  );

  return { sendCodeUpdate, sendLanguageChange };
}
