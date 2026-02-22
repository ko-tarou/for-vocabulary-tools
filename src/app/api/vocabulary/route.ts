import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = createServerClient();
    const { data: vocabList, error: vocabError } = await supabase
      .from("vocabulary")
      .select("id, word, meaning, created_at")
      .order("created_at", { ascending: false });

    if (vocabError) {
      return NextResponse.json(
        { error: vocabError.message },
        { status: 500 }
      );
    }

    const { data: answersList } = await supabase
      .from("answers")
      .select("vocabulary_id, correct");

    const statsByVocab = (answersList ?? []).reduce<
      Record<string, { correct: number; total: number }>
    >((acc, { vocabulary_id, correct }) => {
      if (!acc[vocabulary_id]) {
        acc[vocabulary_id] = { correct: 0, total: 0 };
      }
      acc[vocabulary_id].total += 1;
      if (correct) acc[vocabulary_id].correct += 1;
      return acc;
    }, {});

    const items = (vocabList ?? []).map((v) => {
      const stats = statsByVocab[v.id] ?? { correct: 0, total: 0 };
      const accuracy =
        stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : null;
      return {
        id: v.id,
        word: v.word,
        meaning: v.meaning,
        createdAt: v.created_at,
        correctCount: stats.correct,
        totalCount: stats.total,
        accuracyRate: accuracy,
      };
    });

    return NextResponse.json(items);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { word, meaning } = body as { word?: string; meaning?: string };
    if (!word?.trim() || !meaning?.trim()) {
      return NextResponse.json(
        { error: "単語と意味は必須です" },
        { status: 400 }
      );
    }
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("vocabulary")
      .insert({ word: word.trim(), meaning: meaning.trim() })
      .select("id, word, meaning, created_at")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({
      id: data.id,
      word: data.word,
      meaning: data.meaning,
      createdAt: data.created_at,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
