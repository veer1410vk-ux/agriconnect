import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { WeatherWidget } from "@/components/dashboard/WeatherWidget";
import { MarketTicker } from "@/components/dashboard/MarketTicker";
import { CropCarousel } from "@/components/dashboard/CropCarousel";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { Button } from "@/components/ui/button";
import { 
  Sprout, 
  ShoppingBag, 
  Store, 
  Bell,
  Settings,
  Menu,
  X,
  CloudSun,
  MessageCircle,
  Calendar
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";

const quickActions = [
  { icon: Sprout, label: "Find Crops", path: "/recommendations", color: "bg-leaf/90", iconColor: "text-leaf-foreground" },
  { icon: ShoppingBag, label: "Find Buyers", path: "/marketplace", color: "bg-secondary", iconColor: "text-secondary-foreground" },
  { icon: Store, label: "Find Products", path: "/vendors", color: "bg-accent", iconColor: "text-accent-foreground" },
];

const recentActivities = [
  { icon: "🌾", title: "Rice prices increased", time: "2 hours ago", type: "price" },
  { icon: "🤝", title: "New buyer interested in wheat", time: "5 hours ago", type: "connection" },
  { icon: "☀️", title: "Good weather for sowing", time: "Today", type: "weather" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleVoiceClick = () => {
    toast({
      title: "Voice Assistant",
      description: "Voice assistant will be available soon!",
    });
  };

  return (
    <AppLayout onVoiceClick={handleVoiceClick}>
      {/* Header with gradient */}
      <div className="bg-primary text-primary-foreground">
        <div className="px-4 pt-4 pb-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-foreground/70 text-sm">Welcome back,</p>
              <h1 className="font-heading text-xl font-bold">Farmer</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => navigate("/notifications")}
              >
                <Bell className="h-5 w-5" />
              </Button>
              
              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[280px]">
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-heading font-semibold text-lg">Menu</h2>
                    </div>
                    
                    <nav className="space-y-2">
                      {[
                        { icon: Settings, label: "Settings", path: "/settings" },
                        { icon: CloudSun, label: "Weather", path: "/weather" },
                        { icon: MessageCircle, label: "Chat Support", path: "/chat" },
                        { icon: Calendar, label: "Seasonal Calendar", path: "/calendar" },
                      ].map((item) => (
                        <button
                          key={item.path}
                          onClick={() => {
                            setMenuOpen(false);
                            navigate(item.path);
                          }}
                          className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-muted transition-colors"
                        >
                          <item.icon className="h-5 w-5 text-muted-foreground" />
                          <span className="font-medium">{item.label}</span>
                        </button>
                      ))}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* Weather Widget */}
        <div className="px-4 pb-6 pt-4">
          <WeatherWidget />
        </div>
      </div>

      {/* Quick Actions - Overlapping Cards */}
      <div className="px-4 -mt-4 relative z-10">
        <QuickActions actions={quickActions} />
      </div>

      {/* Content */}
      <div className="px-4 py-6 space-y-6">
        {/* Recent Activity */}
        <div className="bg-card rounded-xl border border-border p-4">
          <h2 className="font-heading font-semibold text-foreground mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-xl">
                  {activity.icon}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {activity.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Crop Recommendations Carousel */}
        <CropCarousel />

        {/* Market Prices */}
        <MarketTicker onViewAll={() => navigate("/marketplace")} />
      </div>
    </AppLayout>
  );
}
