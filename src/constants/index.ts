export const PARTICIPANT_COLORS = [
  '#3B82F6', // blue
  '#10B981', // green
  '#F59E0B', // amber
  '#EF4444', // red
  '#8B5CF6', // purple
  '#EC4899', // pink
  '#06B6D4', // cyan
  '#F97316', // orange
] as const;

export const MAX_PARTICIPANTS_PER_ROOM = 6;
export const MAX_CODE_LENGTH = 10_000;
export const MAX_NICKNAME_LENGTH = 30;
export const ROOM_CODE_LENGTH = 6;
export const CODE_DEBOUNCE_MS = 300;
export const DISCONNECT_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes
export const ROOM_TTL_SECONDS = 24 * 60 * 60; // 24 hours
export const RATE_LIMIT_SUBMISSIONS = 10;
export const RATE_LIMIT_SUBMISSIONS_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
export const RATE_LIMIT_WS_EVENTS_PER_SECOND = 10;
export const RATE_LIMIT_JOIN_PER_MINUTE = 5;
export const JUDGE0_CPU_TIME_LIMIT = 5;
export const JUDGE0_MEMORY_LIMIT = 256000;
