# 単語暗記アプリ

自分で登録した単語で暗記し、**正答率を明確に確認**できる日本語の Web アプリです。

## 機能

- **単語を自分で追加** … 単語と意味を登録して単語帳を作成
- **単語一覧** … 登録した単語と、各単語の正答率（％・プログレスバー）を表示
- **暗記モード** … 単語を出題し、正解/不正解を記録して正答率を更新

## 技術

- Next.js（App Router）、TypeScript、Tailwind CSS
- Supabase（Postgres）で単語・出題履歴を保存

## 開発の準備

1. リポジトリをクローンし、依存関係をインストール:

   ```bash
   npm install
   ```

2. [Supabase](https://supabase.com) でプロジェクトを作成し、SQL Editor で `supabase/migrations/001_initial.sql` の内容を実行してテーブルを作成する。

3. `.env.local` を作成し、Supabase の URL とキーを設定:

   ```bash
   cp .env.local.example .env.local
   ```

   `.env.local` に以下を記入（Supabase ダッシュボードの Settings > API から取得）:

   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`

4. 開発サーバーを起動:

   ```bash
   npm run dev
   ```

   ブラウザで http://localhost:3000 を開く。

## Vercel へのデプロイ手順

1. [Vercel](https://vercel.com) にログインし、Git リポジトリをインポートする。
2. プロジェクトの **Settings > Environment Variables** で次を追加:
   - `NEXT_PUBLIC_SUPABASE_URL` … Supabase の Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` … Supabase の service_role key
3. **Deploy** でデプロイする。Next.js は Vercel でそのまま動作します。

## ライセンス

Private / お好みで。
