import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith('http') &&
    supabaseAnonKey.length > 10
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
}

export async function submitContactMessage(
  payload: ContactSubmission
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) {
    return {
      ok: false,
      error:
        'Supabase is not configured yet. Please use the Email Me button or configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
    };
  }

  const { error } = await supabase.from('contact_messages').insert([
    {
      name: payload.name.trim(),
      email: payload.email.trim(),
      message: payload.message.trim(),
    },
  ]);

  if (error) {
    return {
      ok: false,
      error: error.message || 'Failed to send message. Please try again.',
    };
  }

  return { ok: true };
}
