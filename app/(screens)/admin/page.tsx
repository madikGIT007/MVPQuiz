'use client';

import { useState } from 'react';
import type { Subject } from '../../../lib/types';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [subject, setSubject] = useState<Subject>('informatics');
  const [topic, setTopic] = useState('');
  const [text, setText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async () => {
    setMessage('');
    const response = await fetch('/api/admin/question', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        password,
        subject,
        topic,
        difficulty: 'easy',
        text,
        options,
        correctIndex,
        explanation
      })
    });
    if (!response.ok) {
      setMessage('Неверный пароль или ошибка сохранения.');
      return;
    }
    setMessage('Вопрос добавлен!');
    setTopic('');
    setText('');
    setOptions(['', '', '', '']);
    setCorrectIndex(0);
    setExplanation('');
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="screen-card p-8 w-full max-w-3xl space-y-4">
        <h1 className="text-3xl font-semibold">Админ-панель</h1>
        <p className="text-slate-500">Добавление новых вопросов.</p>
        <input
          className="w-full rounded-2xl border border-slate-200 px-4 py-3"
          placeholder="Пароль"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <div className="grid md:grid-cols-2 gap-4">
          <select
            className="rounded-2xl border border-slate-200 px-4 py-3"
            value={subject}
            onChange={(event) => setSubject(event.target.value as Subject)}
          >
            <option value="informatics">Информатика</option>
            <option value="physics">Физика</option>
          </select>
          <input
            className="rounded-2xl border border-slate-200 px-4 py-3"
            placeholder="Тема"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          />
        </div>
        <textarea
          className="rounded-2xl border border-slate-200 px-4 py-3"
          placeholder="Текст вопроса"
          rows={3}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <div className="grid md:grid-cols-2 gap-4">
          {options.map((option, index) => (
            <input
              key={index}
              className="rounded-2xl border border-slate-200 px-4 py-3"
              placeholder={`Вариант ${index + 1}`}
              value={option}
              onChange={(event) => {
                const next = [...options];
                next[index] = event.target.value;
                setOptions(next);
              }}
            />
          ))}
        </div>
        <div className="flex items-center gap-3">
          <label className="text-slate-500">Правильный вариант:</label>
          <select
            className="rounded-2xl border border-slate-200 px-4 py-2"
            value={correctIndex}
            onChange={(event) => setCorrectIndex(Number(event.target.value))}
          >
            {[0, 1, 2, 3].map((index) => (
              <option key={index} value={index}>
                {index + 1}
              </option>
            ))}
          </select>
        </div>
        <textarea
          className="rounded-2xl border border-slate-200 px-4 py-3"
          placeholder="Пояснение (необязательно)"
          rows={2}
          value={explanation}
          onChange={(event) => setExplanation(event.target.value)}
        />
        {message && <p className="text-sky-600">{message}</p>}
        <button
          className="rounded-2xl bg-sky-500 px-6 py-3 text-white font-semibold hover:bg-sky-600"
          onClick={handleSubmit}
        >
          Добавить вопрос
        </button>
      </div>
    </main>
  );
}
