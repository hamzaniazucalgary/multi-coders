import type { Server, Socket } from 'socket.io';
import type { ClientEvents, ServerEvents, ParticipantInfo } from '../../src/types';
import {
  addParticipant,
  removeParticipant,
  setParticipantOnline,
  getRoomSnapshot,
  getParticipant,
  setRoomProblem,
  checkWsRateLimit,
} from '../services/redis';
import { DISCONNECT_TIMEOUT_MS, RATE_LIMIT_WS_EVENTS_PER_SECOND } from '../../src/constants';

type TypedServer = Server<ClientEvents, ServerEvents>;
type TypedSocket = Socket<ClientEvents, ServerEvents>;

interface SocketMeta {
  roomCode: string;
  participantId: string;
  nickname: string;
}

// Track socket metadata and disconnect timers
const socketMeta = new Map<string, SocketMeta>();
const disconnectTimers = new Map<string, ReturnType<typeof setTimeout>>();

export function getSocketMeta(socketId: string): SocketMeta | undefined {
  return socketMeta.get(socketId);
}

export function registerRoomHandlers(io: TypedServer, socket: TypedSocket) {
  socket.on('ws:join_room', async (data) => {
    const { room_code, participant_id, nickname } = data;

    // Rate limit check
    const allowed = await checkWsRateLimit(socket.id, RATE_LIMIT_WS_EVENTS_PER_SECOND);
    if (!allowed) {
      socket.emit('ws:error', { message: 'Rate limit exceeded' });
      return;
    }

    // Check if this is a reconnection
    const existingTimer = disconnectTimers.get(participant_id);
    if (existingTimer) {
      clearTimeout(existingTimer);
      disconnectTimers.delete(participant_id);
    }

    // Store socket metadata
    socketMeta.set(socket.id, {
      roomCode: room_code,
      participantId: participant_id,
      nickname,
    });

    // Join Socket.io room
    socket.join(room_code);

    // Get existing participant or add new one
    const existing = await getParticipant(room_code, participant_id);
    if (existing) {
      // Reconnection — mark online
      await setParticipantOnline(room_code, participant_id, true);
    } else {
      // New participant
      const participants = await getRoomSnapshot(room_code);
      const colorIndex = participants.participants.length;
      const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#F97316'];
      const color = COLORS[colorIndex % COLORS.length];

      const info: ParticipantInfo = {
        id: participant_id,
        nickname,
        color,
        is_online: true,
      };

      await addParticipant(room_code, participant_id, info);

      // Broadcast join to others
      socket.to(room_code).emit('ws:participant_joined', info);
    }

    // Send full room snapshot to the joiner (includes problem from Redis)
    const snapshot = await getRoomSnapshot(room_code);
    socket.emit('ws:room_snapshot', snapshot);
  });

  // Handle problem change — store in Redis and broadcast to all
  socket.on('ws:problem_change', async (data) => {
    const meta = socketMeta.get(socket.id);
    if (!meta) return;

    const allowed = await checkWsRateLimit(socket.id, RATE_LIMIT_WS_EVENTS_PER_SECOND);
    if (!allowed) return;

    await setRoomProblem(meta.roomCode, data.problem);

    // Broadcast to ALL participants in the room (including sender for confirmation)
    io.to(meta.roomCode).emit('ws:problem_changed', { problem: data.problem });
  });

  // Handle disconnect
  socket.on('disconnect', async () => {
    const meta = socketMeta.get(socket.id);
    if (!meta) return;

    const { roomCode, participantId } = meta;

    // Mark offline immediately
    await setParticipantOnline(roomCode, participantId, false);

    // Set 5-minute timer before full removal
    const timer = setTimeout(async () => {
      await removeParticipant(roomCode, participantId);
      io.to(roomCode).emit('ws:participant_left', { participant_id: participantId });
      disconnectTimers.delete(participantId);
    }, DISCONNECT_TIMEOUT_MS);

    disconnectTimers.set(participantId, timer);
    socketMeta.delete(socket.id);
  });
}
