import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items } = body as {
      items?: Array<{ word?: string; meaning?: string }>;
    };
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "items は配列で 1 件以上必要です" },
        { status: 400 }
      );
    }
    const valid = items
      .map((i) => ({
        word: typeof i.word === "string" ? i.word.trim() : "",
        meaning: typeof i.meaning === "string" ? i.meaning.trim() : "",
      }))
      .filter((i) => i.word !== "" && i.meaning !== "");

    if (valid.length === 0) {
      return NextResponse.json(
        { error: "単語と意味が両方入力された行が 1 件もありません" },
        { status: 400 }
      );
    }

    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("vocabulary")
      .insert(valid.map((i) => ({ word: i.word, meaning: i.meaning })))
      .select("id");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json(
      { count: data?.length ?? 0, ids: (data ?? []).map((r) => r.id) },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
