import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import type { Subject } from '../../../../lib/types';

type Payload = {
  password?: string;
  subject?: Subject;
  topic?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  text?: string;
  options?: string[];
  correctIndex?: number;
  explanation?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as Payload;
  if (!process.env.ADMIN_PASSWORD || body.password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!body.subject || !body.topic || !body.text || !body.options || body.options.length !== 4) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  }

  const created = await prisma.question.create({
    data: {
      subject: body.subject,
      topic: body.topic,
      difficulty: body.difficulty ?? 'easy',
      text: body.text,
      options: body.options,
      correctIndex: body.correctIndex ?? 0,
      explanation: body.explanation
    }
  });

  return NextResponse.json(created);
}
