'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getStoredUser } from '../../../lib/storage';
import type { Question, Subject } from '../../../lib/types';

const QUESTION_TIME = 20;
const TOTAL_QUESTIONS = 10;

export default function QuizPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const subject = searchParams.get('subject') as Subject | null;
  const user = getStoredUser();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [timer, setTimer] = useState(QUESTION_TIME);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [penalty, setPenalty] = useState(0);
  const [warning, setWarning] = useState('');
  const [startTime] = useState(() => Date.now());

  useEffect(() => {
    if (!user) {
      router.replace('/home');
      return;
    }
    if (!subject) {
      router.replace('/subjects');
      return;
    }
    const loadQuestions = async () => {
      const response = await fetch(`/api/questions?subject=${subject}`);
      const data = (await response.json()) as Question[];
      setQuestions(data);
    };
    loadQuestions();
  }, [router, subject, user]);

  useEffect(() => {
    if (showAnswer) {
      return;
    }
    if (timer === 0) {
      handleAnswer(null);
      return;
    }
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : prev));
    }, 1000);
    return () => clearInterval(interval);
  }, [timer, showAnswer]);

  const currentQuestion = questions[current];

  const progressLabel = useMemo(() => `${current + 1}/${TOTAL_QUESTIONS}`, [current]);

  const handleAnswer = (choice: number | null) => {
    if (!currentQuestion || showAnswer) {
      return;
    }
    const isCorrect = choice === currentQuestion.correctIndex;
    setSelected(choice);
    setShowAnswer(true);
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelected(null);
    setShowAnswer(false);
    setTimer(QUESTION_TIME);
    setWarning('');
    if (current + 1 >= TOTAL_QUESTIONS) {
      finishGame();
      return;
    }
    setCurrent((prev) => prev + 1);
  };

  const finishGame = async () => {
    if (!user || !subject) {
      return;
    }
    const durationSec = Math.floor((Date.now() - startTime) / 1000);
    const payload = {
      userId: user.id,
      subject,
      score: Math.max(score + penalty, 0),
      correctCount,
      totalCount: TOTAL_QUESTIONS,
      durationSec
    };
    await fetch('/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    sessionStorage.setItem('lastResult', JSON.stringify({ ...payload, rawScore: score + penalty }));
    router.push('/results');
  };

  const attemptFinishEarly = () => {
    setWarning('Надо ответить на все вопросы! Иначе −5 баллов');
    setPenalty((prev) => prev - 5);
  };

  if (!currentQuestion) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="screen-card p-8">Загружаем вопросы...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-4xl space-y-6">
        <div className="screen-card p-6 flex items-center justify-between">
          <div>
            <p className="text-slate-500">Прогресс</p>
            <p className="text-2xl font-semibold">{progressLabel}</p>
          </div>
          <div className="text-right">
            <p className="text-slate-500">Время</p>
            <p className="text-2xl font-semibold">{timer} сек</p>
          </div>
        </div>
        <div className="timer-bar">
          <span style={{ width: `${(timer / QUESTION_TIME) * 100}%` }} />
        </div>
        <div className="screen-card p-8 space-y-6">
          <div>
            <p className="text-sm uppercase tracking-wide text-slate-500">{currentQuestion.topic}</p>
            <h2 className="text-2xl font-semibold mt-2">{currentQuestion.text}</h2>
          </div>
          <div className="grid gap-4">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = index === currentQuestion.correctIndex;
              const isChosen = selected === index;
              const showState = showAnswer;
              return (
                <button
                  key={option}
                  onClick={() => handleAnswer(index)}
                  disabled={showState}
                  className={`rounded-2xl border px-4 py-4 text-left text-lg transition ${
                    showState && isCorrect
                      ? 'bg-emerald-100 border-emerald-400 animate-pulseGrow'
                      : showState && isChosen && !isCorrect
                      ? 'bg-rose-100 border-rose-400 animate-shake'
                      : 'bg-white border-slate-200 hover-lift'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {showAnswer && (
            <div className="rounded-2xl bg-slate-100 p-4 text-slate-700">
              <p className="font-semibold">Пояснение:</p>
              <p>{currentQuestion.explanation ?? 'Объяснение будет добавлено учителем.'}</p>
            </div>
          )}
          {warning && <p className="text-rose-500 font-semibold">{warning}</p>}
          <div className="flex items-center justify-between">
            <button
              className="rounded-2xl border border-slate-200 px-6 py-3 text-slate-600 hover:bg-slate-100"
              onClick={attemptFinishEarly}
            >
              Завершить
            </button>
            {showAnswer && (
              <button
                className="rounded-2xl bg-sky-500 px-6 py-3 text-white font-semibold hover:bg-sky-600"
                onClick={handleNext}
              >
                {current + 1 >= TOTAL_QUESTIONS ? 'К результату' : 'Следующий'}
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
