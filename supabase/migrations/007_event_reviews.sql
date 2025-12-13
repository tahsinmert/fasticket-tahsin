-- Event Reviews and Ratings Table
CREATE TABLE IF NOT EXISTS public.event_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  CONSTRAINT unique_user_event_review UNIQUE(user_id, event_id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_reviews_event_id ON public.event_reviews(event_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user_id ON public.event_reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_reviews_rating ON public.event_reviews(rating);
CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON public.event_reviews(created_at DESC);

-- Update updated_at trigger
CREATE OR REPLACE FUNCTION public.update_review_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_review_timestamp
  BEFORE UPDATE ON public.event_reviews
  FOR EACH ROW
  EXECUTE FUNCTION public.update_review_updated_at();

-- RLS Policies
ALTER TABLE public.event_reviews ENABLE ROW LEVEL SECURITY;

-- Everyone can view published reviews
CREATE POLICY "Everyone can view published reviews"
  ON public.event_reviews FOR SELECT
  USING (true);

-- Users can create their own reviews (only if they have a booking)
CREATE POLICY "Users can create reviews for booked events"
  ON public.event_reviews FOR INSERT
  WITH CHECK (
    auth.uid() = user_id AND
    EXISTS (
      SELECT 1 FROM public.bookings b
      WHERE b.event_id = event_id
        AND b.user_id = auth.uid()
        AND b.status = 'confirmed'
    )
  );

-- Users can update their own reviews
CREATE POLICY "Users can update their own reviews"
  ON public.event_reviews FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Users can delete their own reviews
CREATE POLICY "Users can delete their own reviews"
  ON public.event_reviews FOR DELETE
  USING (user_id = auth.uid());

COMMENT ON TABLE public.event_reviews IS 'User reviews and ratings for events';

