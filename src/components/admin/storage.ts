import type { SupabaseClient } from '@supabase/supabase-js';

export const bucket = (db: SupabaseClient) => db.storage.from('product-images');

export const imageUrl = (db: SupabaseClient, path: string) =>
  bucket(db).getPublicUrl(path).data.publicUrl;
