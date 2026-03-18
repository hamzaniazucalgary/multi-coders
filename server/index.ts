import { createServer } from 'http';
import { Server } from 'socket.io';
import type { ClientEvents, ServerEvents } from '../src/types';
import { registerRoomHandlers, getSocketMeta } from './handlers/room';
import { registerCodeHandlers } from './handlers/code';
import { registerChatHandlers } from './handlers/chat';

const PORT = parseInt(process.env.SOCKET_PORT || '3001', 10);

const httpServer = createServer();
const io = new Server<ClientEvents, ServerEvents>(httpServer, {
  cors: {
    origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
  pingTimeout: 60000,
  pingInterval: 25000,
});

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  const getMeta = () => getSocketMeta(socket.id);

  // Register all handlers
  registerRoomHandlers(io, socket);
  registerCodeHandlers(socket, getMeta);
  registerChatHandlers(io, socket, getMeta);
});

httpServer.listen(PORT, () => {
  console.log(`Socket.io server running on port ${PORT}`);
});
