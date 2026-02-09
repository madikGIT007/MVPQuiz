import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import type { Subject } from '../../../lib/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const subject = searchParams.get('subject') as Subject | 'all' | null;
  const since = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000);

  const where = {
    createdAt: { gte: since },
    ...(subject && subject !== 'all' ? { subject } : {})
  };

  const grouped = await prisma.gameResult.groupBy({
    by: ['userId'],
    where,
    _sum: { score: true },
    orderBy: { _sum: { score: 'desc' } },
    take: 10
  });

  const userIds = grouped.map((item) => item.userId);
  const users = await prisma.user.findMany({ where: { id: { in: userIds } } });

  const entries = grouped.map((item) => {
    const user = users.find((u) => u.id === item.userId);
    return {
      userId: item.userId,
      fullName: user?.fullName ?? 'Неизвестно',
      className: user?.className ?? null,
      totalScore: item._sum.score ?? 0
    };
  });

  return NextResponse.json(entries);
}
