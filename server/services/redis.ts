import Redis from 'ioredis';
import { ROOM_TTL_SECONDS } from '../../src/constants';
import type { Language, ParticipantInfo, Problem, TestCaseResult } from '../../src/types';

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

export const redis = new Redis(REDIS_URL, {
  maxRetriesPerRequest: 3,
  retryStrategy(times) {
    return Math.min(times * 200, 2000);
  },
});

export const pubRedis = new Redis(REDIS_URL);
export const subRedis = new Redis(REDIS_URL);

// --- Participant Management ---

export async function addParticipant(
  roomCode: string,
  participantId: string,
  info: ParticipantInfo
): Promise<void> {
  const key = `room:${roomCode}:participants`;
  await redis.hset(key, participantId, JSON.stringify(info));
  await redis.expire(key, ROOM_TTL_SECONDS);
}

export async function removeParticipant(
  roomCode: string,
  participantId: string
): Promise<void> {
  await redis.hdel(`room:${roomCode}:participants`, participantId);
}

export async function setParticipantOnline(
  roomCode: string,
  participantId: string,
  isOnline: boolean
): Promise<void> {
  const key = `room:${roomCode}:participants`;
  const data = await redis.hget(key, participantId);
  if (data) {
    const info: ParticipantInfo = JSON.parse(data);
    info.is_online = isOnline;
    await redis.hset(key, participantId, JSON.stringify(info));
  }
}

export async function getParticipants(roomCode: string): Promise<ParticipantInfo[]> {
  const data = await redis.hgetall(`room:${roomCode}:participants`);
  return Object.values(data).map((v) => JSON.parse(v));
}

export async function getParticipant(
  roomCode: string,
  participantId: string
): Promise<ParticipantInfo | null> {
  const data = await redis.hget(`room:${roomCode}:participants`, participantId);
  return data ? JSON.parse(data) : null;
}

// --- Code Snapshots ---

export async function setCode(
  roomCode: string,
  participantId: string,
  code: string
): Promise<void> {
  const key = `room:${roomCode}:code:${participantId}`;
  await redis.set(key, code, 'EX', ROOM_TTL_SECONDS);
}

export async function getCode(roomCode: string, participantId: string): Promise<string | null> {
  return redis.get(`room:${roomCode}:code:${participantId}`);
}

export async function setLanguage(
  roomCode: string,
  participantId: string,
  language: Language
): Promise<void> {
  const key = `room:${roomCode}:language:${participantId}`;
  await redis.set(key, language, 'EX', ROOM_TTL_SECONDS);
}

export async function getLanguage(
  roomCode: string,
  participantId: string
): Promise<Language | null> {
  return redis.get(`room:${roomCode}:language:${participantId}`) as Promise<Language | null>;
}

// --- Results ---

export async function setResults(
  roomCode: string,
  participantId: string,
  results: TestCaseResult[]
): Promise<void> {
  const key = `room:${roomCode}:results:${participantId}`;
  await redis.set(key, JSON.stringify(results), 'EX', ROOM_TTL_SECONDS);
}

export async function getResults(
  roomCode: string,
  participantId: string
): Promise<TestCaseResult[] | null> {
  const data = await redis.get(`room:${roomCode}:results:${participantId}`);
  return data ? JSON.parse(data) : null;
}

// --- Problem State ---

export async function setRoomProblem(roomCode: string, problem: Problem): Promise<void> {
  const key = `room:${roomCode}:problem`;
  await redis.set(key, JSON.stringify(problem), 'EX', ROOM_TTL_SECONDS);
}

export async function getRoomProblem(roomCode: string): Promise<Problem | null> {
  const data = await redis.get(`room:${roomCode}:problem`);
  return data ? JSON.parse(data) : null;
}

// --- Room Snapshot (for late joiners) ---

export async function getRoomSnapshot(roomCode: string) {
  const participants = await getParticipants(roomCode);
  const codes: Record<string, string> = {};
  const languages: Record<string, Language> = {};
  const results: Record<string, TestCaseResult[]> = {};

  for (const p of participants) {
    const code = await getCode(roomCode, p.id);
    if (code) codes[p.id] = code;

    const lang = await getLanguage(roomCode, p.id);
    if (lang) languages[p.id] = lang;

    const res = await getResults(roomCode, p.id);
    if (res) results[p.id] = res;
  }

  const problem = await getRoomProblem(roomCode);

  return { participants, codes, languages, results, problem };
}

// --- Rate Limiting ---

export async function checkWsRateLimit(socketId: string, maxPerSecond: number): Promise<boolean> {
  const key = `ratelimit:ws:${socketId}`;
  const count = await redis.incr(key);
  if (count === 1) {
    await redis.expire(key, 1);
  }
  return count <= maxPerSecond;
}
