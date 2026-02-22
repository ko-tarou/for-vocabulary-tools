"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type VocabularyItem = {
  id: string;
  word: string;
  meaning: string;
  createdAt: string;
  correctCount: number;
  totalCount: number;
  accuracyRate: number | null;
};

export default function VocabularyListPage() {
  const [items, setItems] = useState<VocabularyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchList() {
      try {
        const res = await fetch("/api/vocabulary");
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          setError(data.error ?? "読み込みに失敗しました。");
          return;
        }
        const data = await res.json();
        if (!cancelled) setItems(data);
      } catch {
        if (!cancelled) setError("通信エラーが発生しました。");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchList();
    return () => {
      cancelled = true;
    };
  }, []);

  const overallTotal = items.reduce((s, i) => s + i.totalCount, 0);
  const overallCorrect = items.reduce((s, i) => s + i.correctCount, 0);
  const overallRate =
    overallTotal > 0 ? Math.round((overallCorrect / overallTotal) * 100) : null;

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
      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            単語一覧
          </h2>
          <Link
            href="/vocabulary/add"
            className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            単語を追加
          </Link>
        </div>

        {overallRate !== null && (
          <div className="mb-6 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
            <h3 className="mb-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
              全体の正答率
            </h3>
            <div className="flex items-center gap-3">
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                <div
                  className="h-full rounded-full bg-green-500 dark:bg-green-600"
                  style={{ width: `${overallRate}%` }}
                />
              </div>
              <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                {overallRate}%
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {overallCorrect} / {overallTotal} 問正解
            </p>
          </div>
        )}

        {loading && (
          <p className="text-zinc-500 dark:text-zinc-400">読み込み中…</p>
        )}
        {error && (
          <p className="rounded bg-red-100 px-3 py-2 text-red-800 dark:bg-red-900/30 dark:text-red-200">
            {error}
          </p>
        )}
        {!loading && !error && items.length === 0 && (
          <p className="text-zinc-500 dark:text-zinc-400">
            まだ単語がありません。
            <Link href="/vocabulary/add" className="ml-1 underline">
              単語を追加
            </Link>
          </p>
        )}
        {!loading && !error && items.length > 0 && (
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-zinc-900 dark:text-zinc-50">
                      {item.word}
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-400">
                      {item.meaning}
                    </p>
                  </div>
                  <div className="min-w-[120px] shrink-0 text-right">
                    {item.accuracyRate !== null ? (
                      <>
                        <p className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                          {item.accuracyRate}%
                        </p>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                          <div
                            className="h-full rounded-full bg-green-500 dark:bg-green-600"
                            style={{ width: `${item.accuracyRate}%` }}
                          />
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                          {item.correctCount} / {item.totalCount} 問
                        </p>
                      </>
                    ) : (
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        未出題
                      </p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
