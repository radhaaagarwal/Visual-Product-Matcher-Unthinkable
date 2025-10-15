-- Create products table with metadata
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  price DECIMAL(10,2),
  brand TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create search history table
CREATE TABLE public.search_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  uploaded_image_url TEXT NOT NULL,
  search_type TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create search results table to track matches
CREATE TABLE public.search_results (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  search_id UUID NOT NULL REFERENCES public.search_history(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  similarity_score DECIMAL(5,4) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.search_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.search_results ENABLE ROW LEVEL SECURITY;

-- Products are publicly viewable
CREATE POLICY "Products are viewable by everyone" 
ON public.products 
FOR SELECT 
USING (true);

-- Search history is publicly viewable
CREATE POLICY "Search history is viewable by everyone" 
ON public.search_history 
FOR SELECT 
USING (true);

-- Anyone can create search history
CREATE POLICY "Anyone can create search history" 
ON public.search_history 
FOR INSERT 
WITH CHECK (true);

-- Search results are publicly viewable
CREATE POLICY "Search results are viewable by everyone" 
ON public.search_results 
FOR SELECT 
USING (true);

-- Anyone can create search results
CREATE POLICY "Anyone can create search results" 
ON public.search_results 
FOR INSERT 
WITH CHECK (true);

-- Create storage bucket for uploaded images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('search-images', 'search-images', true);

-- Storage policies for uploaded search images
CREATE POLICY "Search images are publicly accessible" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'search-images');

CREATE POLICY "Anyone can upload search images" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'search-images');

-- Create indexes for better performance
CREATE INDEX idx_products_category ON public.products(category);
CREATE INDEX idx_search_results_search_id ON public.search_results(search_id);
CREATE INDEX idx_search_results_similarity ON public.search_results(similarity_score DESC);