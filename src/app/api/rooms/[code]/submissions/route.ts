import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const room = await prisma.room.findUnique({
      where: { code: params.code },
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    const submissions = await prisma.submission.findMany({
      where: { room_id: room.id },
      orderBy: { submitted_at: 'desc' },
      include: {
        participant: {
          select: { id: true, nickname: true },
        },
      },
    });

    return NextResponse.json(submissions);
  } catch (error) {
    console.error('Failed to get submissions:', error);
    return NextResponse.json({ error: 'Failed to get submissions' }, { status: 500 });
  }
}
