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
  MapPin,
  Star,
  Phone,
  MessageCircle,
  Clock,
  ChevronRight,
  Leaf,
  Droplets,
  Wrench,
  Store
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import type { Json } from "@/integrations/supabase/types";

const categoryIcons: Record<string, React.ElementType> = {
  seeds: Leaf,
  fertilizers: Droplets,
  equipment: Wrench,
  pesticides: Leaf,
};

const categoryColors: Record<string, string> = {
  seeds: "bg-leaf/20 text-leaf",
  fertilizers: "bg-accent/20 text-accent-foreground",
  equipment: "bg-earth/20 text-earth",
  pesticides: "bg-harvest/20 text-harvest",
};

export default function Vendors() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Fetch vendors from database
  const { data: vendors = [], isLoading } = useQuery({
    queryKey: ['vendors'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('vendors')
        .select('*')
        .order('rating', { ascending: false });

      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });

  const filteredVendors = vendors.filter((vendor) => {
    const matchesSearch = vendor.business_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || vendor.business_type === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleCall = (vendor: { business_name: string; contact_phone: string | null }) => {
    if (vendor.contact_phone) {
      window.location.href = `tel:${vendor.contact_phone}`;
    } else {
      toast({
        title: "No phone number",
        description: `${vendor.business_name} hasn't added a phone number yet.`,
        variant: "destructive",
      });
    }
  };

  const handleMessage = (vendor: { business_name: string }) => {
    toast({
      title: "Opening chat...",
      description: `Starting conversation with ${vendor.business_name}`,
    });
  };

  const getOperatingStatus = (operatingHours: Json | null): { isOpen: boolean; hours: string } => {
    if (!operatingHours || typeof operatingHours !== 'object') {
      return { isOpen: true, hours: "Hours not specified" };
    }
    
    const hours = operatingHours as Record<string, string>;
    const now = new Date();
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = days[now.getDay()];
    const todayHours = hours[today] || hours['default'] || '9AM - 6PM';
    
    return { isOpen: true, hours: todayHours };
  };

  const getProducts = (products: Json | null): string[] => {
    if (!products) return [];
    if (Array.isArray(products)) {
      return products.filter((p): p is string => typeof p === 'string').slice(0, 3);
    }
    return [];
  };

  return (
    <AppLayout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b border-border">
        <div className="p-4">
          <h1 className="font-heading text-xl font-bold text-foreground mb-4">
            Vendor Directory
          </h1>

          {/* Category Tabs */}
          <Tabs value={categoryFilter} onValueChange={setCategoryFilter} className="mb-4">
            <TabsList className="w-full grid grid-cols-5 h-auto p-1">
              {[
                { value: "all", label: "All" },
                { value: "seeds", label: "Seeds" },
                { value: "fertilizers", label: "Fertilizer" },
                { value: "equipment", label: "Equipment" },
                { value: "pesticides", label: "Pesticide" },
              ].map((tab) => (
                <TabsTrigger 
                  key={tab.value} 
                  value={tab.value}
                  className="text-xs py-2 px-1"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search vendors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-11"
              />
            </div>
            <VoiceButton size="sm" onClick={() => toast({ title: "Voice search coming soon!" })} />
          </div>
        </div>
      </div>

      {/* Vendors List */}
      <div className="p-4">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" text="Loading vendors..." />
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted-foreground">
                {filteredVendors.length} vendors found
              </p>
              <button className="flex items-center gap-1 text-sm text-primary">
                <MapPin className="h-4 w-4" />
                Map View
              </button>
            </div>

            {filteredVendors.length === 0 ? (
              <div className="text-center py-12">
                <Store className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">No vendors found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search or category filter
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredVendors.map((vendor) => {
                  const CategoryIcon = categoryIcons[vendor.business_type] || Store;
                  const { isOpen, hours } = getOperatingStatus(vendor.operating_hours);
                  const products = getProducts(vendor.products);

                  return (
                    <div
                      key={vendor.id}
                      className="bg-card rounded-xl border border-border overflow-hidden transition-all hover:shadow-md"
                    >
                      <div className="p-4">
                        <div className="flex items-start gap-3">
                          <div className={cn(
                            "h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0",
                            categoryColors[vendor.business_type] || "bg-muted"
                          )}>
                            <CategoryIcon className="h-6 w-6" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-semibold text-foreground line-clamp-1">
                                  {vendor.business_name}
                                </h3>
                                <div className="flex items-center gap-2 mt-1">
                                  <div className="flex items-center gap-1">
                                    <Star className="h-3 w-3 text-secondary fill-secondary" />
                                    <span className="text-xs font-medium">
                                      {vendor.rating ? Number(vendor.rating).toFixed(1) : 'New'}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                      ({vendor.total_reviews || 0})
                                    </span>
                                  </div>
                                  {vendor.region && (
                                    <>
                                      <span className="text-xs text-muted-foreground">•</span>
                                      <span className="text-xs text-muted-foreground">{vendor.region}</span>
                                    </>
                                  )}
                                </div>
                              </div>
                              <span className={cn(
                                "text-xs px-2 py-0.5 rounded-full",
                                isOpen 
                                  ? "bg-leaf/20 text-leaf" 
                                  : "bg-muted text-muted-foreground"
                              )}>
                                {isOpen ? "Open" : "Closed"}
                              </span>
                            </div>

                            {vendor.address && (
                              <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                <span className="line-clamp-1">{vendor.address}</span>
                              </div>
                            )}

                            <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>{hours}</span>
                            </div>

                            {/* Products */}
                            {products.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-3">
                                {products.map((product, i) => (
                                  <span 
                                    key={i}
                                    className="text-[10px] bg-muted px-2 py-0.5 rounded-full"
                                  >
                                    {product}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 mt-4">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1 h-9"
                            onClick={() => handleCall(vendor)}
                          >
                            <Phone className="h-4 w-4 mr-1" />
                            Call
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="flex-1 h-9"
                            onClick={() => handleMessage(vendor)}
                          >
                            <MessageCircle className="h-4 w-4 mr-1" />
                            Message
                          </Button>
                          <Button 
                            size="sm" 
                            className="h-9 px-3"
                            onClick={() => navigate(`/vendor/${vendor.id}`)}
                          >
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
}
