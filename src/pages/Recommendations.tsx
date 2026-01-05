import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { VoiceButton } from "@/components/ui/voice-button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { 
  Search, 
  Filter, 
  Calendar, 
  Droplets, 
  Clock,
  TrendingUp,
  Calculator,
  Leaf,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface Crop {
  id: string;
  name: string;
  category: string;
  growing_season: string;
  growth_duration: number | null;
  water_requirements: string | null;
  expected_yield: number | null;
  yield_unit: string | null;
  difficulty: string | null;
  investment_per_hectare: number | null;
  profit_margin: number | null;
  description: string | null;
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

const waterNeedColors: Record<string, string> = {
  Low: "text-secondary",
  Medium: "text-accent",
  High: "text-sky-500",
};

const difficultyColors: Record<string, string> = {
  easy: "bg-green-100 text-green-700 border-green-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  hard: "bg-red-100 text-red-700 border-red-200",
};

export default function Recommendations() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [seasonFilter, setSeasonFilter] = useState<string>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");
  const [filterOpen, setFilterOpen] = useState(false);
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCrops();
  }, []);

  const fetchCrops = async () => {
    const { data, error } = await supabase
      .from('crops')
      .select('*')
      .order('name');

    if (error) {
      console.error('Error fetching crops:', error);
      toast({
        title: "Error loading crops",
        description: "Please try again later",
        variant: "destructive",
      });
    } else {
      setCrops(data || []);
    }
    setLoading(false);
  };

  const filteredCrops = crops.filter((crop) => {
    const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeason = seasonFilter === "all" || crop.growing_season === seasonFilter || crop.growing_season === "All Season";
    const matchesDifficulty = difficultyFilter === "all" || crop.difficulty === difficultyFilter;
    return matchesSearch && matchesSeason && matchesDifficulty;
  });

  const clearFilters = () => {
    setSeasonFilter("all");
    setDifficultyFilter("all");
    setSearchQuery("");
  };

  const hasActiveFilters = seasonFilter !== "all" || difficultyFilter !== "all" || searchQuery !== "";

  const formatCurrency = (amount: number | null) => {
    if (!amount) return "N/A";
    return `₹${amount.toLocaleString()}`;
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex-1 flex items-center justify-center min-h-[400px]">
          <LoadingSpinner size="lg" text="Loading crops..." />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b border-border">
        <div className="p-4">
          <h1 className="font-heading text-xl font-bold text-foreground mb-4">
            Crop Recommendations
          </h1>
          
          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search crops..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-11"
              />
            </div>
            <VoiceButton 
              size="sm" 
              onClick={() => toast({ title: "Voice search coming soon!" })} 
            />
            
            <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className={cn(
                    "h-11 w-11",
                    hasActiveFilters && "border-primary text-primary"
                  )}
                >
                  <Filter className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[60vh] rounded-t-xl">
                <SheetHeader>
                  <SheetTitle>Filter Crops</SheetTitle>
                </SheetHeader>
                <div className="py-6 space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Season</label>
                    <Select value={seasonFilter} onValueChange={setSeasonFilter}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="All seasons" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Seasons</SelectItem>
                        <SelectItem value="Kharif">Kharif (Monsoon)</SelectItem>
                        <SelectItem value="Rabi">Rabi (Winter)</SelectItem>
                        <SelectItem value="All Season">Year-round</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Difficulty</label>
                    <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="All difficulties" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Difficulties</SelectItem>
                        <SelectItem value="easy">Easy</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button 
                      variant="outline" 
                      className="flex-1 h-12"
                      onClick={clearFilters}
                    >
                      Clear All
                    </Button>
                    <Button 
                      className="flex-1 h-12"
                      onClick={() => setFilterOpen(false)}
                    >
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mt-3">
              {seasonFilter !== "all" && (
                <button
                  onClick={() => setSeasonFilter("all")}
                  className="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs"
                >
                  {seasonFilter}
                  <X className="h-3 w-3" />
                </button>
              )}
              {difficultyFilter !== "all" && (
                <button
                  onClick={() => setDifficultyFilter("all")}
                  className="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs capitalize"
                >
                  {difficultyFilter}
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-4">
          {filteredCrops.length} crops found
        </p>

        <div className="grid gap-4">
          {filteredCrops.map((crop) => (
            <div
              key={crop.id}
              className="bg-card rounded-xl border border-border p-4 transition-all hover:shadow-md hover:border-primary/30"
            >
              <div className="flex gap-4">
                {/* Emoji */}
                <div className="h-16 w-16 rounded-xl bg-muted flex items-center justify-center text-4xl flex-shrink-0">
                  {cropEmojis[crop.name] || '🌱'}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">
                        {crop.name}
                      </h3>
                      {crop.difficulty && (
                        <span className={cn(
                          "text-[10px] px-2 py-0.5 rounded-full border capitalize inline-block mt-1",
                          difficultyColors[crop.difficulty] || difficultyColors.medium
                        )}>
                          {crop.difficulty}
                        </span>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Est. Profit</p>
                      <p className="font-semibold text-green-600">
                        {crop.profit_margin ? `${crop.profit_margin}%` : 'N/A'}
                      </p>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-4 gap-2 mt-3 text-xs">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{crop.growing_season}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{crop.growth_duration ? `${crop.growth_duration}d` : 'N/A'}</span>
                    </div>
                    <div className={cn("flex items-center gap-1", waterNeedColors[crop.water_requirements || 'Medium'])}>
                      <Droplets className="h-3 w-3" />
                      <span>{crop.water_requirements || 'Medium'}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <TrendingUp className="h-3 w-3" />
                      <span>{crop.expected_yield ? `${crop.expected_yield}` : 'N/A'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Button
                className="w-full mt-4 h-11"
                onClick={() => navigate(`/calculator/${crop.id}`)}
              >
                <Calculator className="h-4 w-4 mr-2" />
                Calculate Investment
              </Button>
            </div>
          ))}
        </div>

        {filteredCrops.length === 0 && (
          <div className="text-center py-12">
            <Leaf className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-2">No crops found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your filters or search query
            </p>
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
