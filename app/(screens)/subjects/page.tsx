'use client';

import { useRouter } from 'next/navigation';
import { getStoredUser } from '../../../lib/storage';
import type { Subject } from '../../../lib/types';

const subjects: { id: Subject; title: string; icon: string; description: string }[] = [
  { id: 'informatics', title: 'Информатика', icon: '</>', description: 'Алгоритмы, логика, компьютеры' },
  { id: 'physics', title: 'Физика', icon: '⚛', description: 'Сила, энергия и законы природы' }
];

export default function SubjectsPage() {
  const router = useRouter();
  const user = getStoredUser();

  if (!user) {
    router.replace('/home');
    return null;
  }

  const handlePick = (subject: Subject) => {
    router.push(`/quiz?subject=${subject}`);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-4xl space-y-6">
        <div className="screen-card p-8">
          <h1 className="text-3xl font-semibold">Выбор предмета</h1>
          <p className="text-slate-600 mt-2">Привет, {user.fullName}! Что будем проходить сегодня?</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {subjects.map((subject) => (
            <button
              key={subject.id}
              className="screen-card p-8 text-left hover-lift"
              onClick={() => handlePick(subject.id)}
            >
              <div className="text-4xl mb-4">{subject.icon}</div>
              <h2 className="text-2xl font-semibold">{subject.title}</h2>
              <p className="text-slate-600 mt-2">{subject.description}</p>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
