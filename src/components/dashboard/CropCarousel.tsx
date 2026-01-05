import React from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ArrowRight, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CropCardProps {
  id: string;
  name: string;
  emoji: string;
  season: string;
  duration: string;
  yield: string;
  difficulty: "easy" | "medium" | "hard";
  className?: string;
}

const difficultyColors = {
  easy: "bg-leaf/20 text-leaf",
  medium: "bg-secondary/20 text-secondary-foreground",
  hard: "bg-harvest/20 text-harvest-foreground",
};

export function CropCard({
  id,
  name,
  emoji,
  season,
  duration,
  yield: yieldAmount,
  difficulty,
  className,
}: CropCardProps) {
  const navigate = useNavigate();

  return (
    <div
      className={cn(
        "flex-shrink-0 w-[160px] bg-card rounded-xl border border-border p-4 transition-all hover:shadow-md hover:border-primary/50",
        className
      )}
    >
      <div className="text-4xl mb-3 text-center">{emoji}</div>
      
      <h3 className="font-heading font-semibold text-foreground text-center mb-2">
        {name}
      </h3>
      
      <div className="space-y-1.5 text-xs text-muted-foreground mb-3">
        <div className="flex justify-between">
          <span>Season:</span>
          <span className="text-foreground">{season}</span>
        </div>
        <div className="flex justify-between">
          <span>Duration:</span>
          <span className="text-foreground">{duration}</span>
        </div>
        <div className="flex justify-between">
          <span>Yield:</span>
          <span className="text-foreground">{yieldAmount}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <span
          className={cn(
            "text-[10px] px-2 py-0.5 rounded-full font-medium capitalize",
            difficultyColors[difficulty]
          )}
        >
          {difficulty}
        </span>
      </div>

      <Button
        size="sm"
        variant="outline"
        className="w-full text-xs h-8"
        onClick={() => navigate(`/calculator/${id}`)}
      >
        <Calculator className="h-3 w-3 mr-1" />
        Calculate
      </Button>
    </div>
  );
}

interface CropCarouselProps {
  title?: string;
  onViewAll?: () => void;
  className?: string;
}

const sampleCrops = [
  { id: "rice", name: "Rice", emoji: "🌾", season: "Kharif", duration: "120 days", yield: "40 q/ha", difficulty: "medium" as const },
  { id: "wheat", name: "Wheat", emoji: "🌾", season: "Rabi", duration: "150 days", yield: "35 q/ha", difficulty: "easy" as const },
  { id: "corn", name: "Corn", emoji: "🌽", season: "Kharif", duration: "90 days", yield: "50 q/ha", difficulty: "easy" as const },
  { id: "cotton", name: "Cotton", emoji: "☁️", season: "Kharif", duration: "180 days", yield: "15 q/ha", difficulty: "hard" as const },
  { id: "potato", name: "Potato", emoji: "🥔", season: "Rabi", duration: "100 days", yield: "200 q/ha", difficulty: "medium" as const },
  { id: "tomato", name: "Tomato", emoji: "🍅", season: "All", duration: "70 days", yield: "300 q/ha", difficulty: "medium" as const },
];

export function CropCarousel({ title = "Recommended Crops", onViewAll, className }: CropCarouselProps) {
  const navigate = useNavigate();

  return (
    <div className={cn("", className)}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading font-semibold text-foreground">{title}</h2>
        <button
          onClick={onViewAll || (() => navigate("/recommendations"))}
          className="flex items-center gap-1 text-sm text-primary hover:underline"
        >
          View All
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {sampleCrops.map((crop) => (
          <CropCard key={crop.id} {...crop} />
        ))}
      </div>
    </div>
  );
}
