-- Create table to store Twitter connections
CREATE TABLE public.twitter_connections (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  twitter_username TEXT,
  twitter_user_id TEXT,
  connected_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  is_active BOOLEAN NOT NULL DEFAULT true,
  UNIQUE(user_id)
);

-- Enable Row Level Security
ALTER TABLE public.twitter_connections ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own Twitter connection"
ON public.twitter_connections
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own Twitter connection"
ON public.twitter_connections
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own Twitter connection"
ON public.twitter_connections
FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own Twitter connection"
ON public.twitter_connections
FOR DELETE
USING (auth.uid() = user_id);