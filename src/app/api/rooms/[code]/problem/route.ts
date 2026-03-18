import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { changeProblemSchema } from '@/lib/validations';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const body = await request.json();
    const parsed = changeProblemSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    const { problem_id } = parsed.data;

    const room = await prisma.room.findUnique({
      where: { code: params.code },
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    if (room.status === 'closed') {
      return NextResponse.json({ error: 'Room is closed' }, { status: 410 });
    }

    // Verify problem exists
    const problem = await prisma.problem.findUnique({
      where: { id: problem_id },
    });

    if (!problem) {
      return NextResponse.json({ error: 'Problem not found' }, { status: 404 });
    }

    const updatedRoom = await prisma.room.update({
      where: { code: params.code },
      data: { problem_id },
      include: { problem: true },
    });

    return NextResponse.json({
      id: updatedRoom.id,
      code: updatedRoom.code,
      problem: updatedRoom.problem,
    });
  } catch (error) {
    console.error('Failed to change problem:', error);
    return NextResponse.json({ error: 'Failed to change problem' }, { status: 500 });
  }
}
