import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
            単語暗記アプリ
          </h1>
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
        <p className="text-zinc-600 dark:text-zinc-400">
          単語を登録して暗記し、正答率を確認できます。
        </p>
        <ul className="mt-6 list-inside list-disc space-y-2 text-zinc-700 dark:text-zinc-300">
          <li>
            <Link href="/vocabulary/add" className="underline">
              単語を追加
            </Link>
            して単語帳を作る
          </li>
          <li>
            <Link href="/vocabulary" className="underline">
              単語一覧
            </Link>
            で登録した単語と正答率を確認
          </li>
          <li>
            <Link href="/quiz" className="underline">
              暗記モード
            </Link>
            で出題に答えて正答率を記録
          </li>
        </ul>
      </main>
    </div>
  );
}
