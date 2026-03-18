'use client';

import { useEffect, useRef, useState } from 'react';
import { getSocket, disconnectSocket } from '@/lib/socket';
import type { Socket } from 'socket.io-client';
import type { ClientEvents, ServerEvents } from '@/types';

type TypedSocket = Socket<ServerEvents, ClientEvents>;

export function useSocket() {
  const socketRef = useRef<TypedSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const socket = getSocket();
    socketRef.current = socket;

    socket.on('connect', () => setIsConnected(true));
    socket.on('disconnect', () => setIsConnected(false));

    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      disconnectSocket();
      setIsConnected(false);
    };
  }, []);

  return { socket: socketRef.current, isConnected };
}
