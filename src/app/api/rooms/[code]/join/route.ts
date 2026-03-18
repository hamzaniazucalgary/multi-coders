import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { joinRoomSchema } from '@/lib/validations';
import { PARTICIPANT_COLORS, MAX_PARTICIPANTS_PER_ROOM } from '@/constants';

export async function POST(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const body = await request.json();
    const parsed = joinRoomSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    const { nickname } = parsed.data;

    const room = await prisma.room.findUnique({
      where: { code: params.code },
      include: {
        participants: {
          where: { left_at: null },
        },
      },
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    if (room.status === 'closed') {
      return NextResponse.json({ error: 'Room is closed' }, { status: 410 });
    }

    if (room.participants.length >= MAX_PARTICIPANTS_PER_ROOM) {
      return NextResponse.json({ error: 'Room is full' }, { status: 409 });
    }

    // Assign a color based on participant index
    const colorIndex = room.participants.length % PARTICIPANT_COLORS.length;
    const color = PARTICIPANT_COLORS[colorIndex];

    const participant = await prisma.participant.create({
      data: {
        room_id: room.id,
        nickname,
      },
    });

    return NextResponse.json(
      {
        participant_id: participant.id,
        nickname: participant.nickname,
        color,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Failed to join room:', error);
    return NextResponse.json({ error: 'Failed to join room' }, { status: 500 });
  }
}
