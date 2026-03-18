import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { ROOM_CODE_LENGTH } from '@/constants';

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Exclude ambiguous: I,O,0,1
  let code = '';
  for (let i = 0; i < ROOM_CODE_LENGTH; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export async function POST() {
  try {
    let code: string;
    let attempts = 0;

    // Generate unique room code
    do {
      code = generateRoomCode();
      const existing = await prisma.room.findUnique({ where: { code } });
      if (!existing) break;
      attempts++;
    } while (attempts < 10);

    if (attempts >= 10) {
      return NextResponse.json({ error: 'Failed to generate unique room code' }, { status: 500 });
    }

    const room = await prisma.room.create({
      data: { code: code! },
    });

    return NextResponse.json({ id: room.id, code: room.code }, { status: 201 });
  } catch (error) {
    console.error('Failed to create room:', error);
    return NextResponse.json({ error: 'Failed to create room' }, { status: 500 });
  }
}
