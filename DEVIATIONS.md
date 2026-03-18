# CodeArena — PRD Deviations

This document tracks any deviations from the original PRD (`CodeArena_PRD.md`).

## Phase 0

- **Prisma version:** Using Prisma 5.x instead of latest (7.x) due to breaking changes in Prisma 7's configuration model (removal of `url` in datasource block). Prisma 5 provides identical functionality for our use case.

## Phase 1

- **Linked list / tree problems:** Since Judge0 executes code as standalone programs (no shared data structures), problems involving linked lists and trees use array-based representations instead of actual node-based data structures. Starter code handles I/O parsing.

## Phase 3

- **Redis Pub/Sub:** The PRD describes Redis Pub/Sub for cross-instance broadcasting. For v1 with a single Socket.io server, we use Socket.io rooms directly (simpler, same behavior). The Redis data structure layer is implemented and ready for Pub/Sub upgrade if horizontal scaling is needed.

## General

- **No cursor position events:** `ws:cursor_position` was marked as optional in the PRD and is not implemented in v1. Can be added in a future iteration.
- **Mobile responsive:** View-only mobile layout (P2 in PRD) is not fully implemented. The layout works on tablets but editing on mobile is not optimized.
