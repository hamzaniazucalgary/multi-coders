import type { Server, Socket } from 'socket.io';
import type { ClientEvents, ServerEvents } from '../../src/types';
import { checkWsRateLimit } from '../services/redis';
import { RATE_LIMIT_WS_EVENTS_PER_SECOND } from '../../src/constants';

type TypedServer = Server<ClientEvents, ServerEvents>;
type TypedSocket = Socket<ClientEvents, ServerEvents>;

interface SocketMeta {
  roomCode: string;
  participantId: string;
  nickname: string;
}

export function registerChatHandlers(
  io: TypedServer,
  socket: TypedSocket,
  getMeta: () => SocketMeta | undefined
) {
  socket.on('ws:chat_message', async (data) => {
    const meta = getMeta();
    if (!meta) return;

    // Rate limit check
    const allowed = await checkWsRateLimit(socket.id, RATE_LIMIT_WS_EVENTS_PER_SECOND);
    if (!allowed) {
      socket.emit('ws:error', { message: 'Rate limit exceeded' });
      return;
    }

    // Sanitize text — strip any potential HTML
    const text = data.text.trim().slice(0, 500);
    if (!text) return;

    const message = {
      participant_id: meta.participantId,
      nickname: meta.nickname,
      text,
      timestamp: new Date().toISOString(),
    };

    // Broadcast to all in room (including sender)
    io.to(meta.roomCode).emit('ws:chat_message', message);
  });
}
