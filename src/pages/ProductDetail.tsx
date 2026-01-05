import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Star, Phone, MessageCircle, Share2, Heart, Clock, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const productData = {
  id: "1",
  title: "Fresh Rice - Premium Quality",
  emoji: "🌾",
  price: "₹2,400",
  unit: "/quintal",
  quantity: "50 quintals",
  description: "Premium quality rice harvested this season. Grain size is uniform and moisture content is optimal for storage. Grown using organic methods without chemical pesticides.",
  seller: {
    name: "Ravi Kumar",
    rating: 4.5,
    reviewCount: 23,
    memberSince: "2022",
    verified: true,
  },
  location: "Guntur, Andhra Pradesh",
  distance: "12 km",
  postedOn: "2 days ago",
  views: 156,
};

export default function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleCall = () => {
    toast({ title: "Calling seller...", description: "Connecting to " + productData.seller.name });
  };

  const handleMessage = () => {
    toast({ title: "Opening chat...", description: "Starting conversation with seller" });
  };

  const handleShare = () => {
    toast({ title: "Link copied!", description: "Share this listing with others" });
  };

  const handleWishlist = () => {
    toast({ title: "Added to wishlist", description: "You'll be notified of price changes" });
  };

  return (
    <AppLayout showBottomNav={false} showVoiceFAB={false}>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={handleWishlist}>
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleShare}>
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="h-48 bg-muted flex items-center justify-center text-8xl">
        {productData.emoji}
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Title & Price */}
        <div>
          <h1 className="font-heading text-xl font-bold text-foreground">
            {productData.title}
          </h1>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold text-primary">{productData.price}</span>
            <span className="text-muted-foreground">{productData.unit}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Available: {productData.quantity}
          </p>
        </div>

        {/* Quick Info */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{productData.distance}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{productData.postedOn}</span>
          </div>
        </div>

        {/* Seller Card */}
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{productData.seller.name}</h3>
                {productData.seller.verified && (
                  <span className="text-[10px] bg-leaf/20 text-leaf px-1.5 py-0.5 rounded">
                    Verified
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Star className="h-3 w-3 text-secondary fill-secondary" />
                <span>{productData.seller.rating}</span>
                <span>•</span>
                <span>{productData.seller.reviewCount} reviews</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            📍 {productData.location} • Member since {productData.seller.memberSince}
          </p>
        </div>

        {/* Description */}
        <div>
          <h2 className="font-semibold mb-2">Description</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {productData.description}
          </p>
        </div>
      </div>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4">
        <div className="flex gap-3 max-w-lg mx-auto">
          <Button variant="outline" className="flex-1 h-12" onClick={handleCall}>
            <Phone className="h-5 w-5 mr-2" />
            Call
          </Button>
          <Button className="flex-1 h-12" onClick={handleMessage}>
            <MessageCircle className="h-5 w-5 mr-2" />
            Message
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
