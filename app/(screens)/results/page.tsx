'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getStoredUser } from '../../../lib/storage';

const TOTAL = 10;

type ResultPayload = {
  subject: string;
  score: number;
  correctCount: number;
  totalCount: number;
  durationSec: number;
};

export default function ResultsPage() {
  const router = useRouter();
  const user = getStoredUser();
  const [score, setScore] = useState(0);
  const [payload, setPayload] = useState<ResultPayload | null>(null);

  useEffect(() => {
    if (!user) {
      router.replace('/home');
      return;
    }
    const raw = sessionStorage.getItem('lastResult');
    if (!raw) {
      router.replace('/subjects');
      return;
    }
    const data = JSON.parse(raw) as ResultPayload & { rawScore?: number };
    setPayload(data);
    let current = 0;
    const target = data.score;
    const interval = setInterval(() => {
      current += 1;
      setScore(current);
      if (current >= target) {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, [router, user]);

  const label = useMemo(() => `${payload?.correctCount ?? 0}/${TOTAL}`, [payload]);

  if (!payload) {
    return null;
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="screen-card p-10 w-full max-w-2xl text-center animate-fadeIn">
        <h1 className="text-3xl font-semibold">Отличная работа!</h1>
        <p className="text-slate-600 mt-2">Правильных ответов: {label}</p>
        <div className="mt-6 text-6xl font-bold text-sky-600 animate-countUp">{score}</div>
        <p className="text-slate-500 mt-2">Очков</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="rounded-2xl border border-slate-200 px-6 py-3 text-slate-700 hover:bg-slate-100"
            onClick={() => router.push('/subjects')}
          >
            Ещё раз
          </button>
          <button
            className="rounded-2xl bg-indigo-500 px-6 py-3 text-white font-semibold hover:bg-indigo-600"
            onClick={() => router.push('/leaderboard')}
          >
            В ТОП 10
          </button>
        </div>
      </div>
    </main>
  );
}
