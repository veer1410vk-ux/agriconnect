import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { VoiceButton } from "@/components/ui/voice-button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { 
  Search, 
  Filter, 
  Plus,
  MapPin,
  Star,
  Phone,
  MessageCircle,
  Grid3X3,
  List,
  ShoppingBag,
  Tag,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

export default function Marketplace() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [filterOpen, setFilterOpen] = useState(false);

  // Fetch listings from database
  const { data: listings = [], isLoading } = useQuery({
    queryKey: ['listings', activeTab, user?.id],
    queryFn: async () => {
      let query = supabase
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false });

      if (activeTab === 'sell' && user?.id) {
        query = query.eq('user_id', user.id);
      } else {
        query = query.eq('status', 'active');
      }

      const { data, error } = await query;
      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });

  const filteredListings = listings.filter((listing) => {
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || listing.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleContact = (listingTitle: string, type: "call" | "message") => {
    toast({
      title: type === "call" ? "Calling..." : "Opening chat...",
      description: `Connecting for ${listingTitle}`,
    });
  };

  const formatPrice = (price: number, unit: string) => {
    return `₹${price.toLocaleString('en-IN')}/${unit}`;
  };

  const getCategoryEmoji = (category: string) => {
    const emojis: Record<string, string> = {
      'grains': '🌾',
      'vegetables': '🥬',
      'fruits': '🍎',
      'cotton': '☁️',
      'pulses': '🫘',
      'oilseeds': '🌻',
      'spices': '🌶️',
      'other': '📦',
    };
    return emojis[category.toLowerCase()] || '📦';
  };

  return (
    <AppLayout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b border-border">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="font-heading text-xl font-bold text-foreground">Marketplace</h1>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
              >
                {viewMode === "grid" ? <List className="h-5 w-5" /> : <Grid3X3 className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Buy/Sell Toggle */}
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "buy" | "sell")} className="mb-4">
            <TabsList className="w-full">
              <TabsTrigger value="buy" className="flex-1">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Buy
              </TabsTrigger>
              <TabsTrigger value="sell" className="flex-1">
                <Tag className="h-4 w-4 mr-2" />
                My Listings
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={activeTab === "buy" ? "Search products..." : "Search your listings..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-11"
              />
            </div>
            <VoiceButton size="sm" onClick={() => toast({ title: "Voice search coming soon!" })} />
            
            <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="h-11 w-11">
                  <Filter className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[50vh] rounded-t-xl">
                <SheetHeader>
                  <SheetTitle>Filter Listings</SheetTitle>
                </SheetHeader>
                <div className="py-6 space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="All categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="grains">Grains</SelectItem>
                        <SelectItem value="vegetables">Vegetables</SelectItem>
                        <SelectItem value="fruits">Fruits</SelectItem>
                        <SelectItem value="cotton">Cotton</SelectItem>
                        <SelectItem value="pulses">Pulses</SelectItem>
                        <SelectItem value="oilseeds">Oilseeds</SelectItem>
                        <SelectItem value="spices">Spices</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full h-12" onClick={() => setFilterOpen(false)}>
                    Apply Filters
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Listings */}
      <div className="p-4">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" text="Loading listings..." />
          </div>
        ) : activeTab === "buy" ? (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              {filteredListings.length} listings available
            </p>

            {filteredListings.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">No listings found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search or filters
                </p>
              </div>
            ) : (
              <div className={cn(
                "gap-4",
                viewMode === "grid" ? "grid grid-cols-2" : "flex flex-col"
              )}>
                {filteredListings.map((listing) => (
                  <div
                    key={listing.id}
                    onClick={() => navigate(`/product/${listing.id}`)}
                    className={cn(
                      "bg-card rounded-xl border border-border overflow-hidden transition-all hover:shadow-md hover:border-primary/30 cursor-pointer",
                      viewMode === "list" && "flex"
                    )}
                  >
                    {/* Image */}
                    <div className={cn(
                      "bg-muted flex items-center justify-center",
                      viewMode === "grid" ? "h-24 text-4xl" : "w-20 h-20 flex-shrink-0 text-3xl"
                    )}>
                      {getCategoryEmoji(listing.category)}
                    </div>

                    {/* Content */}
                    <div className="p-3 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-foreground text-sm line-clamp-1">
                            {listing.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {listing.quantity} {listing.unit_type}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary text-sm">
                            ₹{listing.price_per_unit.toLocaleString('en-IN')}
                          </p>
                          <p className="text-[10px] text-muted-foreground">/{listing.unit_type}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{listing.region || 'Nearby'}</span>
                        </div>
                        <span className={cn(
                          "text-[10px] px-2 py-0.5 rounded-full",
                          listing.status === 'active' 
                            ? "bg-leaf/20 text-leaf" 
                            : "bg-muted text-muted-foreground"
                        )}>
                          {listing.status}
                        </span>
                      </div>

                      {viewMode === "list" && (
                        <div className="flex gap-2 mt-3" onClick={(e) => e.stopPropagation()}>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1 h-8 text-xs"
                            onClick={() => handleContact(listing.title, "call")}
                          >
                            <Phone className="h-3 w-3 mr-1" />
                            Call
                          </Button>
                          <Button 
                            size="sm" 
                            className="flex-1 h-8 text-xs"
                            onClick={() => handleContact(listing.title, "message")}
                          >
                            <MessageCircle className="h-3 w-3 mr-1" />
                            Message
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            {filteredListings.length === 0 ? (
              <div className="text-center py-12">
                <Tag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">No listings yet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Start selling your produce to buyers nearby
                </p>
                <Button onClick={() => navigate("/create-listing")}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Listing
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {filteredListings.length} of your listings
                </p>
                {filteredListings.map((listing) => (
                  <div
                    key={listing.id}
                    onClick={() => navigate(`/product/${listing.id}`)}
                    className="bg-card rounded-xl border border-border p-4 cursor-pointer hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 bg-muted rounded-lg flex items-center justify-center text-2xl">
                        {getCategoryEmoji(listing.category)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{listing.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          ₹{listing.price_per_unit.toLocaleString('en-IN')}/{listing.unit_type} • {listing.quantity} {listing.unit_type}
                        </p>
                      </div>
                      <span className={cn(
                        "text-xs px-2 py-1 rounded-full",
                        listing.status === 'active' 
                          ? "bg-leaf/20 text-leaf" 
                          : "bg-muted text-muted-foreground"
                      )}>
                        {listing.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* FAB for creating listing */}
      <button
        onClick={() => navigate("/create-listing")}
        className="fixed bottom-36 right-4 z-40 h-12 w-12 bg-secondary rounded-full shadow-lg flex items-center justify-center text-secondary-foreground hover:scale-105 active:scale-95 transition-transform"
      >
        <Plus className="h-6 w-6" />
      </button>
    </AppLayout>
  );
}
