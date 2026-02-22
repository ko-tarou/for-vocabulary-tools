"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type QuizItem = {
  id: string;
  word: string;
  meaning: string;
  createdAt: string;
};

export default function QuizPage() {
  const [item, setItem] = useState<QuizItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const fetchNext = useCallback(async () => {
    setLoading(true);
    setError(null);
    setShowAnswer(false);
    try {
      const res = await fetch("/api/vocabulary/quiz");
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "取得に失敗しました。");
        setItem(null);
        return;
      }
      setItem(data.item);
    } catch {
      setError("通信エラーが発生しました。");
      setItem(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNext();
  }, [fetchNext]);

  async function recordAnswer(correct: boolean) {
    if (!item) return;
    try {
      await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vocabularyId: item.id, correct }),
      });
    } catch {
      // 記録失敗は無視して次へ
    }
    fetchNext();
  }

  if (loading && !item) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <p className="text-zinc-500 dark:text-zinc-400">読み込み中…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link
            href="/"
            className="text-xl font-bold text-zinc-900 dark:text-zinc-50"
          >
            単語暗記アプリ
          </Link>
          <nav className="flex gap-4">
            <Link
              href="/vocabulary"
              className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              単語一覧
            </Link>
            <Link
              href="/vocabulary/add"
              className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              単語を追加
            </Link>
            <Link
              href="/quiz"
              className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              暗記モード
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          暗記モード
        </h2>

        {error && (
          <p className="mb-4 rounded bg-red-100 px-3 py-2 text-red-800 dark:bg-red-900/30 dark:text-red-200">
            {error}
          </p>
        )}

        {!item && !loading && (
          <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <p className="text-zinc-600 dark:text-zinc-400">
              登録された単語がありません。
            </p>
            <Link
              href="/vocabulary/add"
              className="mt-4 inline-block rounded bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              単語を追加する
            </Link>
          </div>
        )}

        {item && (
          <div className="rounded-lg border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
            <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
              単語
            </p>
            <p className="mb-8 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              {item.word}
            </p>
            {showAnswer ? (
              <>
                <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  意味
                </p>
                <p className="mb-8 text-xl text-zinc-700 dark:text-zinc-300">
                  {item.meaning}
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => recordAnswer(false)}
                    className="rounded bg-red-500 px-6 py-3 font-medium text-white hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700"
                  >
                    不正解
                  </button>
                  <button
                    type="button"
                    onClick={() => recordAnswer(true)}
                    className="rounded bg-green-500 px-6 py-3 font-medium text-white hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700"
                  >
                    正解
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setShowAnswer(true)}
                className="w-full rounded bg-zinc-900 py-3 font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                意味を表示する
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
