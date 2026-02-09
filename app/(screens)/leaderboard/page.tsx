'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getStoredUser } from '../../../lib/storage';
import type { LeaderboardEntry, Subject } from '../../../lib/types';

const filters: { label: string; value: 'all' | Subject }[] = [
  { label: 'Все предметы', value: 'all' },
  { label: 'Информатика', value: 'informatics' },
  { label: 'Физика', value: 'physics' }
];

export default function LeaderboardPage() {
  const router = useRouter();
  const user = getStoredUser();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [filter, setFilter] = useState<'all' | Subject>('all');

  useEffect(() => {
    if (!user) {
      router.replace('/home');
      return;
    }
    const load = async () => {
      const response = await fetch(`/api/leaderboard?subject=${filter}`);
      const data = (await response.json()) as LeaderboardEntry[];
      setEntries(data);
    };
    load();
  }, [filter, router, user]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-4xl space-y-6">
        <div className="screen-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold">ТОП 10 учеников</h1>
            <p className="text-slate-600">За последние 10 дней</p>
          </div>
          <div className="flex gap-2">
            {filters.map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                  filter === item.value
                    ? 'bg-sky-500 text-white'
                    : 'border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="screen-card p-6">
          <table className="w-full text-left">
            <thead className="text-slate-500 text-sm">
              <tr>
                <th className="py-2">Место</th>
                <th>ФИО</th>
                <th>Класс</th>
                <th>Очки</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr key={entry.userId} className="border-t border-slate-100">
                  <td className="py-3 font-semibold">{index + 1}</td>
                  <td>{entry.fullName}</td>
                  <td>{entry.className ?? '—'}</td>
                  <td className="font-semibold text-sky-600">{entry.totalScore}</td>
                </tr>
              ))}
              {entries.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-slate-500">
                    Пока нет результатов.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="text-center">
          <button
            className="rounded-2xl bg-indigo-500 px-6 py-3 text-white font-semibold hover:bg-indigo-600"
            onClick={() => router.push('/subjects')}
          >
            К выбору предмета
          </button>
        </div>
      </div>
    </main>
  );
}
