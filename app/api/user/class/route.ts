import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

export async function POST(request: Request) {
  const body = (await request.json()) as { fullName?: string; className?: string };
  const fullName = body.fullName?.trim();
  const className = body.className?.trim();

  if (!fullName || !className) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  }

  const user = await prisma.user.upsert({
    where: { fullName },
    update: { className },
    create: { fullName, className }
  });

  return NextResponse.json(user);
}
