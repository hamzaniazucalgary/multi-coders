import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { redis } from '@/lib/redis';
import { submitCodeSchema } from '@/lib/validations';
import { executeCode } from '@/lib/judge0';
import type { Language, TestCase } from '@/types';
import { RATE_LIMIT_SUBMISSIONS, RATE_LIMIT_SUBMISSIONS_WINDOW_MS } from '@/constants';

export async function POST(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const body = await request.json();
    const parsed = submitCodeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    const { participant_id, language, code: sourceCode } = parsed.data;

    // Get room with problem
    const room = await prisma.room.findUnique({
      where: { code: params.code },
      include: { problem: true },
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    if (!room.problem) {
      return NextResponse.json({ error: 'No problem selected for this room' }, { status: 400 });
    }

    // Verify participant
    const participant = await prisma.participant.findUnique({
      where: { id: participant_id },
    });

    if (!participant || participant.room_id !== room.id) {
      return NextResponse.json({ error: 'Participant not in this room' }, { status: 403 });
    }

    // Rate limiting: 10 submissions per user per 5 minutes
    const rateLimitKey = `ratelimit:submit:${participant_id}`;
    const now = Date.now();
    const windowStart = now - RATE_LIMIT_SUBMISSIONS_WINDOW_MS;

    // Remove old entries and count recent ones
    await redis.zremrangebyscore(rateLimitKey, 0, windowStart);
    const recentCount = await redis.zcard(rateLimitKey);

    if (recentCount >= RATE_LIMIT_SUBMISSIONS) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Max 10 submissions per 5 minutes.' },
        { status: 429 }
      );
    }

    // Add current submission to rate limit window
    await redis.zadd(rateLimitKey, now, `${now}`);
    await redis.expire(rateLimitKey, Math.ceil(RATE_LIMIT_SUBMISSIONS_WINDOW_MS / 1000));

    // Create submission record
    const submission = await prisma.submission.create({
      data: {
        room_id: room.id,
        participant_id,
        language,
        code: sourceCode,
        status: 'running',
      },
    });

    // Execute code against test cases
    const testCases = room.problem.test_cases as unknown as TestCase[];

    try {
      const results = await executeCode(sourceCode, language as Language, testCases);

      // Update submission with results
      const updatedSubmission = await prisma.submission.update({
        where: { id: submission.id },
        data: {
          results: JSON.parse(JSON.stringify(results)),
          status: 'completed',
        },
      });

      // Store results in Redis for real-time sync
      await redis.set(
        `room:${params.code}:results:${participant_id}`,
        JSON.stringify(results),
        'EX',
        86400
      );

      return NextResponse.json({
        id: updatedSubmission.id,
        status: 'completed',
        results,
      });
    } catch (execError) {
      await prisma.submission.update({
        where: { id: submission.id },
        data: { status: 'error' },
      });

      return NextResponse.json(
        { error: execError instanceof Error ? execError.message : 'Execution failed' },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error('Failed to submit code:', error);
    return NextResponse.json({ error: 'Failed to submit code' }, { status: 500 });
  }
}
