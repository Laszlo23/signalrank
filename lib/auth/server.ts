import { supabase } from "@/lib/db/client";
import type { User } from "@/types";

export async function getCurrentUser(): Promise<User | null> {
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) return null;

    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", session.user.id)
      .single();

    if (error) return null;
    return data;
  } catch (error) {
    console.error("Error fetching current user:", error);
    return null;
  }
}

export async function createUser(
  email: string,
  username: string,
  wallet?: string
): Promise<User | null> {
  try {
    const { data, error } = await supabase
      .from("users")
      .insert({
        email,
        username,
        wallet_address: wallet,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Error creating user:", error);
    return null;
  }
}

export async function updateUserReputation(
  userId: string,
  reputationDelta: number
): Promise<void> {
  try {
    await supabase
      .from("users")
      .update({
        reputation_score: supabase.rpc("increment_reputation", {
          user_id: userId,
          delta: reputationDelta,
        }),
      })
      .eq("id", userId);
  } catch (error) {
    console.error("Error updating reputation:", error);
  }
}