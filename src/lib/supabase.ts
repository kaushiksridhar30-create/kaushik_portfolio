import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
// Web3Forms access key is a public client-side key
const web3FormsKey =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) ||
  'b6f944d5-a73e-48f9-b590-2fa0503483cb';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith('http') &&
    supabaseAnonKey.length > 10
);

export const isWeb3FormsConfigured = Boolean(
  web3FormsKey && web3FormsKey.trim().length > 10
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
  const trimmed = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
  };

  if (!supabase && !isWeb3FormsConfigured) {
    return {
      ok: false,
      error:
        'Contact form backend is not configured yet. Please use the Email Me button.',
    };
  }

  let anySuccess = false;
  let lastError = '';

  if (supabase) {
    const { error } = await supabase.from('contact_messages').insert([trimmed]);
    if (error) {
      lastError = error.message || 'Failed to save message to Supabase.';
    } else {
      anySuccess = true;
    }
  }

  if (isWeb3FormsConfigured) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: trimmed.name,
          from_name: trimmed.name,
          email: trimmed.email,
          replyto: trimmed.email,
          message: trimmed.message,
          subject: `New Portfolio Message from ${trimmed.name}`,
        }),
      });
      const data = (await response.json()) as { success?: boolean; message?: string };
      if (response.ok && data.success) {
        anySuccess = true;
      } else {
        lastError = data.message || 'Failed to send email via Web3Forms.';
      }
    } catch {
      lastError = 'Network error while sending via Web3Forms.';
    }
  }

  if (!anySuccess) {
    return {
      ok: false,
      error: lastError || 'Failed to send message. Please try again.',
    };
  }

  return { ok: true };
}
