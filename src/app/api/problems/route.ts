import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const problems = await prisma.problem.findMany({
      select: {
        id: true,
        title: true,
        slug: true,
        difficulty: true,
      },
      orderBy: { created_at: 'asc' },
    });

    return NextResponse.json(problems);
  } catch (error) {
    console.error('Failed to get problems:', error);
    return NextResponse.json({ error: 'Failed to get problems' }, { status: 500 });
  }
}
