'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { setStoredUser } from '../../../lib/storage';

type AuthResponse = {
  id: string;
  fullName: string;
  className: string | null;
};

export default function HomePage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('');
  const [needsClass, setNeedsClass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async () => {
    setLoading(true);
    setError('');
    const response = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName })
    });

    if (!response.ok) {
      setLoading(false);
      setError('Не удалось сохранить пользователя.');
      return;
    }

    const data = (await response.json()) as AuthResponse;
    if (data.className) {
      setStoredUser({ id: data.id, fullName: data.fullName, className: data.className });
      router.push('/subjects');
    } else {
      setNeedsClass(true);
      setStoredUser({ id: data.id, fullName: data.fullName });
    }
    setLoading(false);
  };

  const handleSaveClass = async () => {
    if (!className.trim()) {
      setError('Введите класс.');
      return;
    }
    setLoading(true);
    setError('');
    const response = await fetch('/api/user/class', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, className })
    });
    if (!response.ok) {
      setLoading(false);
      setError('Не удалось сохранить класс.');
      return;
    }
    const data = (await response.json()) as AuthResponse;
    setStoredUser({ id: data.id, fullName: data.fullName, className: data.className ?? className });
    setLoading(false);
    router.push('/subjects');
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="screen-card p-10 w-full max-w-xl animate-fadeIn">
        <h1 className="text-3xl font-semibold">Добро пожаловать!</h1>
        <p className="text-slate-600 mt-2">Введите ФИО, чтобы начать.</p>
        <div className="mt-6 space-y-4">
          <input
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-sky-300"
            placeholder="Иванов Иван Иванович"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            disabled={needsClass}
          />
          {needsClass && (
            <input
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-sky-300"
              placeholder="Класс (например, 7А)"
              value={className}
              onChange={(event) => setClassName(event.target.value)}
            />
          )}
          {error && <p className="text-rose-500">{error}</p>}
          {!needsClass ? (
            <button
              className="w-full rounded-2xl bg-sky-500 text-white py-3 text-lg font-semibold hover:bg-sky-600 transition"
              onClick={handleAuth}
              disabled={loading || !fullName.trim()}
            >
              {loading ? 'Сохраняем...' : 'Продолжить'}
            </button>
          ) : (
            <button
              className="w-full rounded-2xl bg-indigo-500 text-white py-3 text-lg font-semibold hover:bg-indigo-600 transition"
              onClick={handleSaveClass}
              disabled={loading}
            >
              {loading ? 'Сохраняем...' : 'Сохранить класс'}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
