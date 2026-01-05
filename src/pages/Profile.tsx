import React from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Settings, ChevronRight, MapPin, Phone, Mail, Edit2, Star, Package, Calculator, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function Profile() {
  const navigate = useNavigate();
  const { profile, user, signOut, isLoading } = useAuth();
  const { toast } = useToast();

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed out",
      description: "You've been successfully signed out",
    });
    navigate("/welcome");
  };

  const getUserTypeIcon = () => {
    switch (profile?.user_type) {
      case 'farmer': return '👨‍🌾';
      case 'buyer': return '🛒';
      case 'vendor': return '🏪';
      default: return '👤';
    }
  };

  const getUserTypeLabel = () => {
    switch (profile?.user_type) {
      case 'farmer': return 'Farmer';
      case 'buyer': return 'Buyer';
      case 'vendor': return 'Vendor';
      default: return 'User';
    }
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex-1 flex items-center justify-center min-h-[400px]">
          <LoadingSpinner size="lg" text="Loading profile..." />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="bg-primary text-primary-foreground p-6 pb-16">
        <div className="flex justify-end mb-4">
          <Button variant="ghost" size="icon" className="text-primary-foreground" onClick={() => navigate("/settings")}>
            <Settings className="h-5 w-5" />
          </Button>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="h-24 w-24 rounded-full bg-primary-foreground/20 flex items-center justify-center text-4xl">
              {getUserTypeIcon()}
            </div>
            <button className="absolute bottom-0 right-0 h-8 w-8 bg-secondary rounded-full flex items-center justify-center shadow-lg">
              <Edit2 className="h-4 w-4 text-secondary-foreground" />
            </button>
          </div>
          <h1 className="font-heading text-xl font-bold mt-4">
            {profile?.full_name || 'User'}
          </h1>
          <p className="text-primary-foreground/70 text-sm">
            {getUserTypeLabel()} Account
            {profile?.is_verified && ' ✓'}
          </p>
        </div>
      </div>

      <div className="px-4 -mt-8">
        <div className="bg-card rounded-xl border border-border p-4 grid grid-cols-3 gap-4 text-center">
          {[
            { label: "Listings", value: "0", icon: Package },
            { label: "Saved", value: "0", icon: Star },
            { label: "Calculations", value: "0", icon: Calculator }
          ].map((stat, i) => (
            <div key={i}>
              <stat.icon className="h-5 w-5 mx-auto text-primary mb-1" />
              <p className="font-bold text-lg">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-card rounded-xl border border-border divide-y divide-border">
          {[
            { icon: Mail, label: "Email", value: profile?.email || user?.email || "Not set" },
            { icon: Phone, label: "Phone", value: profile?.phone || "Not set" },
            { icon: MapPin, label: "Location", value: profile?.region || "Not set" }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-4">
              <item.icon className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="font-medium">{item.value}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          ))}
        </div>

        <Button 
          variant="outline" 
          className="w-full h-12 text-destructive hover:text-destructive hover:bg-destructive/10" 
          onClick={handleSignOut}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </AppLayout>
  );
}
