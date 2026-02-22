-- 単語テーブル
CREATE TABLE IF NOT EXISTS vocabulary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  word TEXT NOT NULL,
  meaning TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 出題履歴テーブル（正答率用）
CREATE TABLE IF NOT EXISTS answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vocabulary_id UUID NOT NULL REFERENCES vocabulary(id) ON DELETE CASCADE,
  correct BOOLEAN NOT NULL,
  answered_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_answers_vocabulary_id ON answers(vocabulary_id);
CREATE INDEX IF NOT EXISTS idx_answers_answered_at ON answers(answered_at);

-- RLS を無効にするか、匿名/認証ポリシーを設定する
-- このアプリではサービスロールで API からアクセスするため、RLS を有効にする場合はポリシーを追加
ALTER TABLE vocabulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;

-- 全アクセスを許可（サービスロールは RLS をバイパスするため、anon で API を使う場合用）
CREATE POLICY "Allow all for vocabulary" ON vocabulary FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for answers" ON answers FOR ALL USING (true) WITH CHECK (true);
