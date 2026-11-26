import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/** true, ако в .env.local са въведени данни за Supabase проект. */
export const isSupabaseConfigured = Boolean(url && key && !url.includes('YOUR_PROJECT'));

// В браузъра се използва само публичният (publishable) ключ.
// Ключът service_role НИКОГА не се поставя във фронтенд кода – защитата идва от RLS.
export const supabase = isSupabaseConfigured ? createClient(url, key) : null;

export function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase не е конфигуриран. Попълнете файла .env.local (вижте README).');
  }
  return supabase;
}
