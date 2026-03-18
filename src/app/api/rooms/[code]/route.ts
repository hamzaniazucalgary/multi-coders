import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const room = await prisma.room.findUnique({
      where: { code: params.code },
      include: {
        problem: true,
        participants: {
          where: { left_at: null },
          select: { id: true, nickname: true },
        },
      },
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    if (room.status === 'closed') {
      return NextResponse.json({ error: 'Room is closed' }, { status: 410 });
    }

    return NextResponse.json({
      id: room.id,
      code: room.code,
      status: room.status,
      problem: room.problem,
      participants: room.participants,
      participant_count: room.participants.length,
      created_at: room.created_at,
    });
  } catch (error) {
    console.error('Failed to get room:', error);
    return NextResponse.json({ error: 'Failed to get room' }, { status: 500 });
  }
}
