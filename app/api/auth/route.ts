import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function POST(request: Request) {
  const body = (await request.json()) as { fullName?: string };
  const fullName = body.fullName?.trim();
  if (!fullName) {
    return NextResponse.json({ error: 'Full name required' }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { fullName } });
  if (existing) {
    return NextResponse.json(existing);
  }

  const created = await prisma.user.create({ data: { fullName } });
  return NextResponse.json(created);
}
