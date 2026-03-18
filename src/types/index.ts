// ---- Database Models ----

export interface Problem {
  id: string;
  title: string;
  slug: string;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  examples: ProblemExample[];
  constraints: string[];
  starter_code: StarterCode;
  test_cases: TestCase[];
  created_at: Date;
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface StarterCode {
  python: string;
  javascript: string;
  go: string;
}

export type Language = 'python' | 'javascript' | 'go';

export const LANGUAGE_IDS: Record<Language, number> = {
  python: 71,
  javascript: 63,
  go: 60,
};

export interface TestCase {
  input: string;
  expected_output: string;
  is_hidden: boolean;
}

export interface Room {
  id: string;
  code: string;
  problem_id: string | null;
  status: 'active' | 'closed';
  created_at: Date;
  closed_at: Date | null;
}

export interface Participant {
  id: string;
  room_id: string;
  nickname: string;
  joined_at: Date;
  left_at: Date | null;
}

export interface Submission {
  id: string;
  room_id: string;
  participant_id: string;
  language: string;
  code: string;
  results: TestCaseResult[] | null;
  status: 'pending' | 'running' | 'completed' | 'error';
  submitted_at: Date;
}

export interface TestCaseResult {
  test_case_index: number;
  passed: boolean;
  output: string;
  expected: string;
  runtime_ms: number;
  is_hidden: boolean;
}

// ---- WebSocket Events ----

export interface ParticipantInfo {
  id: string;
  nickname: string;
  color: string;
  is_online: boolean;
}

export interface RoomSnapshot {
  participants: ParticipantInfo[];
  codes: Record<string, string>;
  languages: Record<string, Language>;
  results: Record<string, TestCaseResult[]>;
  problem: Problem | null;
}

// Client -> Server
export interface ClientEvents {
  'ws:join_room': (data: { room_code: string; participant_id: string; nickname: string }) => void;
  'ws:code_update': (data: { code: string; language: Language }) => void;
  'ws:language_change': (data: { language: Language }) => void;
  'ws:chat_message': (data: { text: string }) => void;
  'ws:problem_change': (data: { problem: Problem }) => void;
}

// Server -> Client
export interface ServerEvents {
  'ws:participant_joined': (data: ParticipantInfo) => void;
  'ws:participant_left': (data: { participant_id: string }) => void;
  'ws:code_sync': (data: { participant_id: string; code: string; language: Language }) => void;
  'ws:run_started': (data: { participant_id: string }) => void;
  'ws:run_result': (data: { participant_id: string; results: TestCaseResult[] }) => void;
  'ws:problem_changed': (data: { problem: Problem }) => void;
  'ws:room_snapshot': (data: RoomSnapshot) => void;
  'ws:chat_message': (data: { participant_id: string; nickname: string; text: string; timestamp: string }) => void;
  'ws:error': (data: { message: string }) => void;
}

// ---- API Request/Response Types ----

export interface CreateRoomResponse {
  code: string;
  id: string;
}

export interface JoinRoomRequest {
  nickname: string;
}

export interface JoinRoomResponse {
  participant_id: string;
  nickname: string;
  color: string;
}

export interface SubmitCodeRequest {
  participant_id: string;
  language: Language;
  code: string;
}

export interface ProblemListItem {
  id: string;
  title: string;
  slug: string;
  difficulty: 'easy' | 'medium' | 'hard';
}
