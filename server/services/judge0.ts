// Judge0 service is shared via src/lib/judge0.ts
// The socket server broadcasts run events but actual execution
// is handled by the REST API route (POST /api/rooms/[code]/submit)
// This file re-exports for convenience if needed from server context.

export { executeCode } from '../../src/lib/judge0';
