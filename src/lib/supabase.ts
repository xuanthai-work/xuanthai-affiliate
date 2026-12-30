import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.PUBLIC_SUPABASE_URL;
const key = import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const missingEnv = [
  !url && 'PUBLIC_SUPABASE_URL',
  !key && 'PUBLIC_SUPABASE_PUBLISHABLE_KEY',
].filter((name) => name !== false);

/** `null` khi thiếu biến môi trường, để build không hỏng. */
export const supabase = url && key ? createClient(url, key) : null;
