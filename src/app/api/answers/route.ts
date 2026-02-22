import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { vocabularyId, correct } = body as {
      vocabularyId?: string;
      correct?: boolean;
    };
    if (!vocabularyId || typeof correct !== "boolean") {
      return NextResponse.json(
        { error: "vocabularyId と correct は必須です" },
        { status: 400 }
      );
    }
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("answers")
      .insert({
        vocabulary_id: vocabularyId,
        correct,
      })
      .select("id, vocabulary_id, correct, answered_at")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({
      id: data.id,
      vocabularyId: data.vocabulary_id,
      correct: data.correct,
      answeredAt: data.answered_at,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
