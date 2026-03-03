import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/db/client";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Increment view count
    await supabase.rpc("increment_view_count", { project_id: id });

    const { data: project, error: projectError } = await supabase
      .from("projects")
      .select(
        "*, creator:users(id,username,avatar_url,reputation_score), ai_analyses(*)"
      )
      .eq("id", id)
      .single();

    if (projectError) throw projectError;

    const { data: predictions, error: predictionsError } = await supabase
      .from("predictions")
      .select(
        "*, user:users(username,avatar_url), market:prediction_markets(*)"
      )
      .eq("project_id", id);

    if (predictionsError) throw predictionsError;

    const { data: discussions, error: discussionsError } = await supabase
      .from("discussions")
      .select("*, user:users(username,avatar_url), replies:discussion_replies(*)")
      .eq("project_id", id)
      .order("created_at", { ascending: false });

    if (discussionsError) throw discussionsError;

    return NextResponse.json({
      project,
      predictions: predictions || [],
      discussions: discussions || [],
    });
  } catch (error) {
    console.error("Error fetching project:", error);
    return NextResponse.json(
      { error: "Failed to fetch project" },
      { status: 500 }
    );
  }
}