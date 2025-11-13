// lib/artist.js
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export const getArtists = async () => {
  try {
    console.log("🔄 Fetching artists...");
    
    // استخدم ORDER BY id بدلاً من created_at
    const { data, error } = await supabase
      .from("artist")
      .select("id, name, img")
      .order("id", { ascending: false });  // ✅ استخدم id
    
    if (error) {
      console.error("❌ Supabase error:", error);
      return [];
    }
    
    console.log("✅ Artists fetched:", data?.length || 0, "items");
    return data || [];
  } catch (error) {
    console.error("❌ Error in getArtists:", error);
    return [];
  }
};

// باقي الدوال تبقى كما هي
export const addArtist = async (artistData) => {
  try {
    const { data, error } = await supabase
      .from("artist")
      .insert([{
        name: artistData.name,
        img: artistData.img
      }])
      .select("id, name, img");
    
    if (error) throw error;
    return data?.[0] || null;
  } catch (error) {
    console.error("Error adding artist:", error);
    throw error;
  }
};

export const updateArtist = async (id, updates) => {
  try {
    const { data, error } = await supabase
      .from("artist")
      .update({
        name: updates.name,
        img: updates.img
      })
      .eq("id", id)
      .select("id, name, img");
    
    if (error) throw error;
    return data?.[0] || null;
  } catch (error) {
    console.error("Error updating artist:", error);
    throw error;
  }
};

export const deleteArtist = async (id) => {
  try {
    const { error } = await supabase
      .from("artist")
      .delete()
      .eq("id", id);
    
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("Error deleting artist:", error);
    throw error;
  }
};