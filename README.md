# CodeArena

A real-time collaborative coding platform where users join a shared room, pick a problem, and each get their own code editor. Every participant's code is streamed in real time to all others as read-only panels. Users can run code against test cases independently and see each other's results. Think "LeetCode meets Google Docs."

![CodeArena Screenshot](imgs/1.png)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Code Editor | Monaco Editor (@monaco-editor/react) |
| Real-Time | Socket.io (WebSocket) |
| Database | PostgreSQL 16 |
| Cache / Pub-Sub | Redis 7 |
| Code Execution | Judge0 API |
| Validation | Zod |
| ORM | Prisma 5 |

## Prerequisites

- Node.js 18+
- Docker & Docker Compose
- pnpm (`npm install -g pnpm`)
- A free [Judge0 CE API key](https://rapidapi.com/judge0-official/api/judge0-ce) from RapidAPI

## Setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd codearena

# 2. Install dependencies
pnpm install

# 3. Start PostgreSQL and Redis
docker compose up -d

# 4. Set up environment variables
cp .env.example .env
# Edit .env with your Judge0 API key from RapidAPI

# 5. Push database schema and seed problems
pnpm prisma db push
pnpm prisma db seed

# 6. Start the Next.js app (port 3000)
pnpm dev

# 7. In a separate terminal, start the WebSocket server (port 3001)
pnpm socket
```

Open http://localhost:3000 to use the app.

## Architecture

```
Browser (Monaco + React) <--HTTPS/WS--> Next.js App (API + SSR)
                                              |
                                     +--------+--------+
                                     |                  |
                                PostgreSQL           Redis
                              (Problems, Rooms)   (Real-time state,
                                                   Pub/Sub, Rate limits)
                                     |
                                  Judge0 API
                               (Code execution)
```

- **Next.js** serves the frontend and REST API routes
- **Socket.io server** (port 3001) handles real-time WebSocket events
- **Redis** stores ephemeral room state (participants, code snapshots, current problem, languages, results) with 24h TTL
- **PostgreSQL** stores persistent data (problems, rooms, participants, submissions)
- **Judge0 API** executes user code in sandboxed containers

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/rooms` | Create a new room |
| GET | `/api/rooms/:code` | Get room details + current problem |
| POST | `/api/rooms/:code/join` | Join room with nickname |
| PATCH | `/api/rooms/:code/problem` | Change selected problem |
| GET | `/api/problems` | List all problems |
| GET | `/api/problems/:slug` | Get full problem details |
| POST | `/api/rooms/:code/submit` | Submit code for execution |
| GET | `/api/rooms/:code/submissions` | Get all submissions for room |

## WebSocket Events

### Client to Server
| Event | Payload | Description |
|-------|---------|-------------|
| `ws:join_room` | `{ room_code, participant_id, nickname }` | Join a room |
| `ws:code_update` | `{ code, language }` | Send code update (debounced 300ms) |
| `ws:language_change` | `{ language }` | Change programming language |
| `ws:chat_message` | `{ text }` | Send chat message |
| `ws:problem_change` | `{ problem }` | Change the room's problem (broadcasts to all) |

### Server to Client
| Event | Payload | Description |
|-------|---------|-------------|
| `ws:room_snapshot` | `{ participants, codes, languages, results, problem }` | Full room state for late joiners |
| `ws:participant_joined` | `{ id, nickname, color, is_online }` | New participant joined |
| `ws:participant_left` | `{ participant_id }` | Participant left (after 5min timeout) |
| `ws:code_sync` | `{ participant_id, code, language }` | Code update from another participant |
| `ws:run_result` | `{ participant_id, results }` | Execution results |
| `ws:problem_changed` | `{ problem }` | Problem was changed for all participants |
| `ws:chat_message` | `{ participant_id, nickname, text, timestamp }` | Chat message |
| `ws:error` | `{ message }` | Error message |

## Problem Bank

15 seeded problems across three difficulty levels:

**Easy:** Two Sum, Valid Parentheses, Reverse Linked List, Merge Two Sorted Lists, Best Time to Buy and Sell Stock

**Medium:** Group Anagrams, 3Sum, Longest Substring Without Repeating Characters, Binary Tree Level Order Traversal, Coin Change, Course Schedule, Merge Intervals

**Hard:** Trapping Rain Water, Median of Two Sorted Arrays, Serialize and Deserialize Binary Tree

Each problem includes starter code for Python, JavaScript, and Go, with 5-10 test cases (3 visible, rest hidden).
