import React, { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { 
  ArrowLeft, 
  Calculator,
  Sprout,
  Droplets,
  Users,
  Wrench,
  TrendingUp,
  Share2,
  Bookmark,
  Info,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { 
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

interface Crop {
  id: string;
  name: string;
  growing_season: string;
  growth_duration: number | null;
  expected_yield: number | null;
  yield_unit: string | null;
  investment_per_hectare: number | null;
  profit_margin: number | null;
}

const cropEmojis: Record<string, string> = {
  'Rice': '🌾',
  'Wheat': '🌾',
  'Tomato': '🍅',
  'Onion': '🧅',
  'Cotton': '☁️',
  'Sugarcane': '🎋',
  'Potato': '🥔',
  'Maize': '🌽',
  'Groundnut': '🥜',
  'Soybean': '🫘',
};

const costIcons = {
  seeds: Sprout,
  fertilizers: Droplets,
  labor: Users,
  equipment: Wrench,
  irrigation: Droplets,
  pesticides: Sprout,
  miscellaneous: Info,
};

const costLabels: Record<string, string> = {
  seeds: "Seeds & Seedlings",
  fertilizers: "Fertilizers",
  labor: "Labor",
  equipment: "Equipment Rental",
  irrigation: "Irrigation",
  pesticides: "Pesticides",
  miscellaneous: "Miscellaneous",
};

// Default cost distribution percentages
const costDistribution = {
  seeds: 0.10,
  fertilizers: 0.20,
  labor: 0.30,
  equipment: 0.15,
  irrigation: 0.10,
  pesticides: 0.08,
  miscellaneous: 0.07,
};

export default function InvestmentCalculator() {
  const { cropId } = useParams<{ cropId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  const [crop, setCrop] = useState<Crop | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [landSize, setLandSize] = useState(1);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    fetchCrop();
  }, [cropId]);

  const fetchCrop = async () => {
    if (!cropId) return;

    const { data, error } = await supabase
      .from('crops')
      .select('*')
      .eq('id', cropId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching crop:', error);
      toast({
        title: "Error loading crop",
        description: "Please try again later",
        variant: "destructive",
      });
    } else if (data) {
      setCrop(data);
    } else {
      toast({
        title: "Crop not found",
        description: "The requested crop could not be found",
        variant: "destructive",
      });
      navigate('/recommendations');
    }
    setLoading(false);
  };

  const calculations = useMemo(() => {
    if (!crop) return null;

    const baseInvestment = crop.investment_per_hectare || 50000;
    const totalCost = baseInvestment * landSize;
    const expectedYield = (crop.expected_yield || 0) * landSize;
    const profitMargin = crop.profit_margin || 30;
    const expectedRevenue = totalCost * (1 + profitMargin / 100);
    const profit = expectedRevenue - totalCost;
    const roi = profitMargin;
    
    const costBreakdown = Object.entries(costDistribution).map(([key, percentage]) => ({
      name: costLabels[key],
      value: Math.round(totalCost * percentage),
      icon: costIcons[key as keyof typeof costIcons],
      percentage: (percentage * 100).toFixed(1),
    }));

    return {
      totalCost,
      expectedYield,
      expectedRevenue,
      profit,
      roi,
      costBreakdown,
    };
  }, [crop, landSize]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Investment Calculator - ${crop?.name}`,
        text: `Check out the investment calculation for ${crop?.name}: Total investment ₹${calculations?.totalCost.toLocaleString()}, Expected ROI ${calculations?.roi}%`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied!",
        description: "Share this calculation with others",
      });
    }
  };

  const handleSave = async () => {
    if (!user || !crop || !calculations) {
      toast({
        title: "Cannot save",
        description: "Please sign in to save calculations",
        variant: "destructive",
      });
      return;
    }

    setSaving(true);
    const { error } = await supabase.from('investment_calculations').insert({
      user_id: user.id,
      crop_id: crop.id,
      crop_name: crop.name,
      land_size: landSize,
      land_unit: 'hectares',
      total_investment: calculations.totalCost,
      expected_revenue: calculations.expectedRevenue,
      expected_profit: calculations.profit,
      cost_breakdown: calculations.costBreakdown.reduce((acc, item) => {
        acc[item.name] = item.value;
        return acc;
      }, {} as Record<string, number>),
    });

    setSaving(false);

    if (error) {
      console.error('Error saving calculation:', error);
      toast({
        title: "Error saving",
        description: "Please try again later",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Calculation Saved!",
        description: "You can view it later in your profile",
      });
    }
  };

  if (loading) {
    return (
      <AppLayout showBottomNav={false} showVoiceFAB={false}>
        <div className="flex-1 flex items-center justify-center min-h-[400px]">
          <LoadingSpinner size="lg" text="Loading calculator..." />
        </div>
      </AppLayout>
    );
  }

  if (!crop || !calculations) {
    return (
      <AppLayout showBottomNav={false} showVoiceFAB={false}>
        <div className="flex-1 flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <h2 className="font-heading text-xl font-bold mb-2">Crop Not Found</h2>
            <Button onClick={() => navigate('/recommendations')}>
              Browse Crops
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout showBottomNav={false} showVoiceFAB={false}>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-primary text-primary-foreground">
        <div className="flex items-center p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-primary-foreground hover:bg-primary-foreground/10 mr-3"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-heading font-semibold text-lg">Investment Calculator</h1>
            <p className="text-xs text-primary-foreground/70">
              {crop.name} • {crop.growth_duration ? `${crop.growth_duration} days` : 'N/A'}
            </p>
          </div>
          <div className="text-4xl">{cropEmojis[crop.name] || '🌱'}</div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Land Size Slider */}
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-4">
            <Label className="text-base font-semibold">Land Size</Label>
            <span className="text-2xl font-bold text-primary">
              {landSize} <span className="text-sm text-muted-foreground">hectare{landSize > 1 ? 's' : ''}</span>
            </span>
          </div>
          <Slider
            value={[landSize]}
            onValueChange={(value) => setLandSize(value[0])}
            min={0.5}
            max={10}
            step={0.5}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>0.5 ha</span>
            <span>10 ha</span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">Total Investment</p>
            <p className="text-xl font-bold text-foreground">
              ₹{calculations.totalCost.toLocaleString()}
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">Expected Revenue</p>
            <p className="text-xl font-bold text-green-600">
              ₹{Math.round(calculations.expectedRevenue).toLocaleString()}
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">Expected Profit</p>
            <p className={cn(
              "text-xl font-bold",
              calculations.profit >= 0 ? "text-green-600" : "text-destructive"
            )}>
              {calculations.profit >= 0 ? "+" : ""}₹{Math.round(calculations.profit).toLocaleString()}
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">ROI</p>
            <p className={cn(
              "text-xl font-bold flex items-center gap-1",
              calculations.roi >= 0 ? "text-green-600" : "text-destructive"
            )}>
              <TrendingUp className="h-4 w-4" />
              {calculations.roi}%
            </p>
          </div>
        </div>

        {/* Yield Info */}
        <div className="bg-muted/50 rounded-xl p-4 flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
            <Sprout className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium">Expected Yield</p>
            <p className="text-lg font-bold text-foreground">
              {calculations.expectedYield.toLocaleString()} {crop.yield_unit || 'kg'}
            </p>
          </div>
        </div>

        {/* Cost Breakdown */}
        <Collapsible open={showDetails} onOpenChange={setShowDetails}>
          <CollapsibleTrigger asChild>
            <Button variant="outline" className="w-full justify-between h-12">
              <span className="flex items-center gap-2">
                <Calculator className="h-4 w-4" />
                Cost Breakdown
              </span>
              {showDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-4">
            <div className="bg-card rounded-xl border border-border divide-y divide-border">
              {calculations.costBreakdown.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                      <span className="font-semibold">₹{item.value.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{item.percentage}% of total</p>
                  </div>
                );
              })}
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button 
            variant="outline" 
            className="flex-1 h-12"
            onClick={handleSave}
            disabled={saving}
          >
            <Bookmark className="h-4 w-4 mr-2" />
            {saving ? 'Saving...' : 'Save'}
          </Button>
          <Button 
            variant="outline" 
            className="flex-1 h-12"
            onClick={handleShare}
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>

        {/* Back to Recommendations */}
        <Button 
          className="w-full h-12"
          onClick={() => navigate("/recommendations")}
        >
          Explore More Crops
        </Button>
      </div>
    </AppLayout>
  );
}
