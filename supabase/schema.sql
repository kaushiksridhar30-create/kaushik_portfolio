-- Create contact_messages table for the portfolio contact form
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(trim(name)) > 0),
  email TEXT NOT NULL CHECK (char_length(trim(email)) > 0),
  message TEXT NOT NULL CHECK (char_length(trim(message)) > 0),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to INSERT messages only (no public SELECT, UPDATE, or DELETE)
CREATE POLICY "Allow anonymous contact submissions"
  ON public.contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (true);
