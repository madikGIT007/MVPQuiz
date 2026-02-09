'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getStoredUser } from '../lib/storage';

export default function StartScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      const user = getStoredUser();
      router.replace(user ? '/subjects' : '/home');
    }, 1400);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center gradient-header">
      <div className="screen-card p-10 text-center animate-fadeIn">
        <div className="text-5xl mb-4">&lt;/&gt; ⚛</div>
        <h1 className="text-3xl font-semibold">Школьная викторина</h1>
        <p className="mt-3 text-slate-600">Быстрые школьные викторины</p>
      </div>
    </main>
  );
}
