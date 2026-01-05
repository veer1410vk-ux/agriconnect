-- Create crops table for crop information and recommendations
CREATE TABLE public.crops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  scientific_name TEXT,
  category TEXT NOT NULL,
  growing_season TEXT NOT NULL,
  climate_requirements JSONB DEFAULT '{}',
  soil_requirements JSONB DEFAULT '{}',
  growth_duration INTEGER, -- in days
  expected_yield DECIMAL(10,2),
  yield_unit TEXT DEFAULT 'kg/hectare',
  image_url TEXT,
  description TEXT,
  investment_per_hectare DECIMAL(12,2),
  profit_margin DECIMAL(5,2),
  difficulty TEXT DEFAULT 'medium',
  water_requirements TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create listings table for marketplace
CREATE TABLE public.listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  crop_id UUID REFERENCES public.crops(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  quantity DECIMAL(10,2) NOT NULL,
  unit_type TEXT NOT NULL DEFAULT 'kg',
  price_per_unit DECIMAL(12,2) NOT NULL,
  location_lat DOUBLE PRECISION,
  location_lng DOUBLE PRECISION,
  region TEXT,
  images JSONB DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'active',
  listing_type TEXT NOT NULL DEFAULT 'sell',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE DEFAULT (now() + interval '30 days')
);

-- Create vendors table for vendor directory
CREATE TABLE public.vendors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  business_name TEXT NOT NULL,
  business_type TEXT NOT NULL,
  description TEXT,
  products JSONB DEFAULT '[]',
  operating_hours JSONB DEFAULT '{}',
  contact_phone TEXT,
  contact_email TEXT,
  website TEXT,
  rating DECIMAL(2,1) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  location_lat DOUBLE PRECISION,
  location_lng DOUBLE PRECISION,
  address TEXT,
  region TEXT,
  verified_business BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create vendor reviews table
CREATE TABLE public.vendor_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES public.vendors(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(vendor_id, user_id)
);

-- Create saved items table for wishlist/favorites
CREATE TABLE public.saved_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  listing_id UUID REFERENCES public.listings(id) ON DELETE CASCADE,
  vendor_id UUID REFERENCES public.vendors(id) ON DELETE CASCADE,
  crop_id UUID REFERENCES public.crops(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  CHECK (
    (listing_id IS NOT NULL)::int + 
    (vendor_id IS NOT NULL)::int + 
    (crop_id IS NOT NULL)::int = 1
  )
);

-- Create investment calculations table
CREATE TABLE public.investment_calculations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  crop_id UUID REFERENCES public.crops(id) ON DELETE SET NULL,
  crop_name TEXT NOT NULL,
  land_size DECIMAL(10,2) NOT NULL,
  land_unit TEXT DEFAULT 'hectares',
  total_investment DECIMAL(14,2) NOT NULL,
  expected_revenue DECIMAL(14,2),
  expected_profit DECIMAL(14,2),
  cost_breakdown JSONB DEFAULT '{}',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.crops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.investment_calculations ENABLE ROW LEVEL SECURITY;

-- Crops: Public read, admin write
CREATE POLICY "Anyone can view crops"
ON public.crops FOR SELECT
USING (true);

CREATE POLICY "Admins can manage crops"
ON public.crops FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- Listings: Public read, owner write
CREATE POLICY "Anyone can view active listings"
ON public.listings FOR SELECT
USING (status = 'active' OR user_id = auth.uid());

CREATE POLICY "Users can create listings"
ON public.listings FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own listings"
ON public.listings FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own listings"
ON public.listings FOR DELETE
USING (auth.uid() = user_id);

-- Vendors: Public read, owner write
CREATE POLICY "Anyone can view vendors"
ON public.vendors FOR SELECT
USING (true);

CREATE POLICY "Users can create own vendor profile"
ON public.vendors FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own vendor profile"
ON public.vendors FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own vendor profile"
ON public.vendors FOR DELETE
USING (auth.uid() = user_id);

-- Vendor Reviews: Public read, authenticated write
CREATE POLICY "Anyone can view reviews"
ON public.vendor_reviews FOR SELECT
USING (true);

CREATE POLICY "Authenticated users can create reviews"
ON public.vendor_reviews FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews"
ON public.vendor_reviews FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews"
ON public.vendor_reviews FOR DELETE
USING (auth.uid() = user_id);

-- Saved Items: Owner only
CREATE POLICY "Users can view own saved items"
ON public.saved_items FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can save items"
ON public.saved_items FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove saved items"
ON public.saved_items FOR DELETE
USING (auth.uid() = user_id);

-- Investment Calculations: Owner only
CREATE POLICY "Users can view own calculations"
ON public.investment_calculations FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create calculations"
ON public.investment_calculations FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own calculations"
ON public.investment_calculations FOR DELETE
USING (auth.uid() = user_id);

-- Add update triggers
CREATE TRIGGER update_listings_updated_at
  BEFORE UPDATE ON public.listings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_vendors_updated_at
  BEFORE UPDATE ON public.vendors
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Function to update vendor rating
CREATE OR REPLACE FUNCTION public.update_vendor_rating()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.vendors
  SET 
    rating = (SELECT COALESCE(AVG(rating), 0) FROM public.vendor_reviews WHERE vendor_id = COALESCE(NEW.vendor_id, OLD.vendor_id)),
    total_reviews = (SELECT COUNT(*) FROM public.vendor_reviews WHERE vendor_id = COALESCE(NEW.vendor_id, OLD.vendor_id))
  WHERE id = COALESCE(NEW.vendor_id, OLD.vendor_id);
  RETURN COALESCE(NEW, OLD);
END;
$$;

-- Trigger to update rating on review changes
CREATE TRIGGER update_vendor_rating_on_review
  AFTER INSERT OR UPDATE OR DELETE ON public.vendor_reviews
  FOR EACH ROW
  EXECUTE FUNCTION public.update_vendor_rating();

-- Insert sample crops data
INSERT INTO public.crops (name, scientific_name, category, growing_season, growth_duration, expected_yield, yield_unit, investment_per_hectare, profit_margin, difficulty, water_requirements, description) VALUES
('Rice', 'Oryza sativa', 'Cereals', 'Kharif', 120, 4500, 'kg/hectare', 45000, 35, 'medium', 'High', 'Staple food crop requiring flooded fields'),
('Wheat', 'Triticum aestivum', 'Cereals', 'Rabi', 150, 3500, 'kg/hectare', 35000, 40, 'easy', 'Medium', 'Major winter crop with good market demand'),
('Tomato', 'Solanum lycopersicum', 'Vegetables', 'All Season', 90, 25000, 'kg/hectare', 80000, 50, 'medium', 'Medium', 'High-value vegetable with year-round demand'),
('Onion', 'Allium cepa', 'Vegetables', 'Rabi', 120, 20000, 'kg/hectare', 60000, 45, 'medium', 'Low', 'Essential kitchen vegetable with good storage'),
('Cotton', 'Gossypium hirsutum', 'Cash Crops', 'Kharif', 180, 2000, 'kg/hectare', 55000, 30, 'hard', 'Medium', 'Important fiber crop for textile industry'),
('Sugarcane', 'Saccharum officinarum', 'Cash Crops', 'All Season', 365, 70000, 'kg/hectare', 120000, 25, 'hard', 'High', 'Perennial crop for sugar production'),
('Potato', 'Solanum tuberosum', 'Vegetables', 'Rabi', 100, 25000, 'kg/hectare', 90000, 40, 'medium', 'Medium', 'Popular vegetable with diverse culinary uses'),
('Maize', 'Zea mays', 'Cereals', 'Kharif', 100, 5000, 'kg/hectare', 40000, 35, 'easy', 'Medium', 'Versatile crop for food and fodder'),
('Groundnut', 'Arachis hypogaea', 'Oilseeds', 'Kharif', 120, 2500, 'kg/hectare', 50000, 45, 'medium', 'Low', 'Oil crop with good protein content'),
('Soybean', 'Glycine max', 'Oilseeds', 'Kharif', 110, 2000, 'kg/hectare', 35000, 40, 'easy', 'Medium', 'Protein-rich oilseed crop');