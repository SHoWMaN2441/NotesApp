import { supabase } from "../lib/supabase";

export const uploadImage = async (file: File) => {
  const fileName = `${Date.now()}-${file.name}`;

  const { error } = await supabase.storage
    .from("notesapp")
    .upload(fileName, file);

  if (error) {
    console.error("Upload error:", error);
    return "";
  }

  const { data } = supabase.storage
    .from("notesapp")
    .getPublicUrl(fileName);

  return data.publicUrl;
};