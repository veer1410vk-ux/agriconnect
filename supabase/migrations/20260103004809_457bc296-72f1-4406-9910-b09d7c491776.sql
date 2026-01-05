-- Fix security issues identified in the scan

-- 1. Add UPDATE policy for investment_calculations
CREATE POLICY "Users can update own calculations" 
ON public.investment_calculations 
FOR UPDATE 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 2. Add DELETE policy for profiles (GDPR compliance)
CREATE POLICY "Users can delete their own profile" 
ON public.profiles 
FOR DELETE 
USING (auth.uid() = id);

-- 3. Update listings policies to require authentication for location access
-- First drop the existing public policy
DROP POLICY IF EXISTS "Anyone can view active listings" ON public.listings;

-- Create new policies that protect location data
CREATE POLICY "Authenticated users can view active listings" 
ON public.listings 
FOR SELECT 
TO authenticated
USING (status = 'active');

-- 4. Update vendors policies to require authentication for contact info
DROP POLICY IF EXISTS "Anyone can view vendors" ON public.vendors;

-- Create authenticated-only policy for vendors
CREATE POLICY "Authenticated users can view vendors" 
ON public.vendors 
FOR SELECT 
TO authenticated
USING (true);