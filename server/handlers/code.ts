import type { Socket } from 'socket.io';
import type { ClientEvents, ServerEvents } from '../../src/types';
import { setCode, setLanguage, checkWsRateLimit } from '../services/redis';
import { MAX_CODE_LENGTH, RATE_LIMIT_WS_EVENTS_PER_SECOND } from '../../src/constants';

type TypedSocket = Socket<ClientEvents, ServerEvents>;

interface SocketMeta {
  roomCode: string;
  participantId: string;
}

// We need access to socket metadata from the room handler
// This is passed via a getter function
export function registerCodeHandlers(
  socket: TypedSocket,
  getMeta: () => SocketMeta | undefined
) {
  socket.on('ws:code_update', async (data) => {
    const meta = getMeta();
    if (!meta) return;

    // Rate limit check
    const allowed = await checkWsRateLimit(socket.id, RATE_LIMIT_WS_EVENTS_PER_SECOND);
    if (!allowed) {
      socket.emit('ws:error', { message: 'Rate limit exceeded' });
      return;
    }

    // Validate code size
    if (data.code.length > MAX_CODE_LENGTH) {
      socket.emit('ws:error', { message: 'Code exceeds maximum size of 10,000 characters' });
      return;
    }

    // Store in Redis
    await setCode(meta.roomCode, meta.participantId, data.code);
    await setLanguage(meta.roomCode, meta.participantId, data.language);

    // Broadcast to others in the room
    socket.to(meta.roomCode).emit('ws:code_sync', {
      participant_id: meta.participantId,
      code: data.code,
      language: data.language,
    });
  });

  socket.on('ws:language_change', async (data) => {
    const meta = getMeta();
    if (!meta) return;

    const allowed = await checkWsRateLimit(socket.id, RATE_LIMIT_WS_EVENTS_PER_SECOND);
    if (!allowed) return;

    await setLanguage(meta.roomCode, meta.participantId, data.language);

    // Broadcast language change as a code sync event
    socket.to(meta.roomCode).emit('ws:code_sync', {
      participant_id: meta.participantId,
      code: '', // Will be filled from Redis by the receiver if needed
      language: data.language,
    });
  });
}
