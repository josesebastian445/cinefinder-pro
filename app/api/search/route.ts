import { NextRequest, NextResponse } from "next/server";
import { searchMulti } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query")?.trim();

  if (!query || query.length < 2) {
    return NextResponse.json(
      { error: "Enter at least two characters." },
      { status: 400 }
    );
  }

  try {
    const results = await searchMulti(query);
    return NextResponse.json(results);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unable to search right now."
      },
      { status: 500 }
    );
  }
}
