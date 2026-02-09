import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import type { Subject } from '../../../lib/types';

const TOTAL = 10;

const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const subject = searchParams.get('subject') as Subject | null;
  if (!subject) {
    return NextResponse.json({ error: 'Subject required' }, { status: 400 });
  }

  const allQuestions = await prisma.question.findMany({
    where: { subject },
    orderBy: { createdAt: 'asc' }
  });

  const selected = shuffle(allQuestions).slice(0, TOTAL).map((question) => ({
    ...question,
    options: question.options as string[]
  }));
  return NextResponse.json(selected);
}
