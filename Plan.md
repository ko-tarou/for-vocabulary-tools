# 単語暗記アプリ開発プラン

## 目標

- **技術**: Next.js（Vercel デプロイ対応）
- **言語**: 日本語 UI
- **機能**: 単語を自分で登録し、正答率を分かりやすく表示する

## アーキテクチャ概要

- **フロント**: Next.js App Router、日本語 UI
- **データ**: Supabase（Postgres）で単語・出題履歴を永続化
- **デプロイ**: Vercel

## データ設計

- **単語 (vocabulary)**: id, word, meaning, created_at
- **出題履歴 (answers)**: id, vocabulary_id, correct, answered_at
- 正答率 = その単語の correct=true の数 / その単語の出題数

## 画面・機能

- **単語一覧**: 登録した単語リスト、各単語の正答率を％とプログレスで表示
- **単語追加**: フォームで「単語」「意味」を入力して登録
- **暗記モード**: 単語を 1 つ表示し、正解/不正解を記録して次へ

## 技術スタック

- フレームワーク: Next.js (App Router)
- 言語: TypeScript、UI は日本語
- スタイル: Tailwind CSS
- DB: Supabase（@supabase/supabase-js）
- デプロイ: Vercel
