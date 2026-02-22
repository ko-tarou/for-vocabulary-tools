import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = createServerClient();
    const { data: list, error } = await supabase
      .from("vocabulary")
      .select("id, word, meaning, created_at");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    const items = list ?? [];
    if (items.length === 0) {
      return NextResponse.json({ item: null });
    }
    const index = Math.floor(Math.random() * items.length);
    const chosen = items[index];
    return NextResponse.json({
      item: {
        id: chosen.id,
        word: chosen.word,
        meaning: chosen.meaning,
        createdAt: chosen.created_at,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
