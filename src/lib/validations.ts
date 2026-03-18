import { z } from 'zod';

export const joinRoomSchema = z.object({
  nickname: z.string().min(1, 'Nickname is required').max(30, 'Nickname must be 30 characters or less').trim(),
});

export const submitCodeSchema = z.object({
  participant_id: z.string().uuid('Invalid participant ID'),
  language: z.enum(['python', 'javascript', 'go']),
  code: z.string().min(1, 'Code is required').max(10_000, 'Code must be 10,000 characters or less'),
});

export const changeProblemSchema = z.object({
  problem_id: z.string().uuid('Invalid problem ID'),
});
