"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Entry = { word: string; meaning: string };

export default function AddVocabularyPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[]>([{ word: "", meaning: "" }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const wordInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  function updateEntry(index: number, field: "word" | "meaning", value: string) {
    setEntries((prev) =>
      prev.map((e, i) => (i === index ? { ...e, [field]: value } : e))
    );
  }

  function addRow() {
    setEntries((prev) => {
      const next = [...prev, { word: "", meaning: "" }];
      const newIndex = next.length - 1;
      setTimeout(() => wordInputRefs.current[newIndex]?.focus(), 0);
      return next;
    });
  }

  function removeRow(index: number) {
    if (entries.length <= 1) return;
    setEntries((prev) => prev.filter((_, i) => i !== index));
  }

  function handleKeyDown(
    e: React.KeyboardEvent,
    index: number,
    _field: "word" | "meaning"
  ) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    addRow();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const valid = entries
      .map((e) => ({ word: e.word.trim(), meaning: e.meaning.trim() }))
      .filter((e) => e.word !== "" && e.meaning !== "");
    if (valid.length === 0) {
      setError("単語と意味を入力してください。（空の行は無視されます）");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/vocabulary/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: valid }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "登録に失敗しました。");
        return;
      }
      router.push("/vocabulary");
    } catch {
      setError("通信エラーが発生しました。");
    } finally {
      setLoading(false);
    }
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
      <main className="mx-auto max-w-3xl px-4 py-8">
        <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          単語を追加
        </h2>
        <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">
          Enter キーで新しい行を追加。空の行は登録時に無視されます。
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <p className="rounded bg-red-100 px-3 py-2 text-red-800 dark:bg-red-900/30 dark:text-red-200">
              {error}
            </p>
          )}
          <div className="space-y-3">
            {entries.map((entry, index) => (
              <div
                key={index}
                className="flex flex-wrap items-center gap-2 gap-y-2"
              >
                <input
                  ref={(el) => {
                    wordInputRefs.current[index] = el;
                  }}
                  type="text"
                  value={entry.word}
                  onChange={(e) => updateEntry(index, "word", e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, index, "word")}
                  placeholder="単語"
                  className="min-w-0 flex-1 rounded border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-50"
                  disabled={loading}
                  aria-label={`行 ${index + 1} 単語`}
                />
                <span className="shrink-0 text-zinc-500 dark:text-zinc-400">
                  :
                </span>
                <input
                  type="text"
                  value={entry.meaning}
                  onChange={(e) => updateEntry(index, "meaning", e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, index, "meaning")}
                  placeholder="意味"
                  className="min-w-0 flex-1 rounded border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-50"
                  disabled={loading}
                  aria-label={`行 ${index + 1} 意味`}
                />
                {entries.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRow(index)}
                    className="shrink-0 rounded border border-zinc-300 px-2 py-1.5 text-sm text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  >
                    削除
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {loading ? "登録中…" : "登録する"}
            </button>
            <button
              type="button"
              onClick={addRow}
              className="rounded border border-zinc-300 px-4 py-2 font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              行を追加
            </button>
            <Link
              href="/vocabulary"
              className="rounded border border-zinc-300 px-4 py-2 font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              キャンセル
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
