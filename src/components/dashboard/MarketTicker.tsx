import React from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, ArrowRight } from "lucide-react";

interface PriceItem {
  crop: string;
  price: string;
  change: number;
  unit: string;
}

interface MarketTickerProps {
  prices?: PriceItem[];
  onViewAll?: () => void;
  className?: string;
}

const defaultPrices: PriceItem[] = [
  { crop: "Rice", price: "₹2,450", change: 2.3, unit: "/quintal" },
  { crop: "Wheat", price: "₹2,125", change: 1.8, unit: "/quintal" },
  { crop: "Cotton", price: "₹6,380", change: -0.5, unit: "/quintal" },
  { crop: "Sugarcane", price: "₹315", change: 0.2, unit: "/quintal" },
  { crop: "Soybean", price: "₹4,850", change: -1.2, unit: "/quintal" },
];

export function MarketTicker({
  prices = defaultPrices,
  onViewAll,
  className,
}: MarketTickerProps) {
  return (
    <div className={cn("bg-card rounded-xl border border-border", className)}>
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-leaf" />
          <h2 className="font-heading font-semibold text-foreground">
            Market Prices
          </h2>
        </div>
        <button
          onClick={onViewAll}
          className="flex items-center gap-1 text-sm text-primary hover:underline"
        >
          View All
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="p-4 space-y-3">
        {prices.slice(0, 4).map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-2 border-b border-border/50 last:border-0"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-lg">
                {item.crop === "Rice" && "🌾"}
                {item.crop === "Wheat" && "🌾"}
                {item.crop === "Cotton" && "☁️"}
                {item.crop === "Sugarcane" && "🎋"}
                {item.crop === "Soybean" && "🫘"}
              </div>
              <span className="font-medium text-foreground">{item.crop}</span>
            </div>
            
            <div className="text-right">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">
                  {item.price}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.unit}
                </span>
              </div>
              <div
                className={cn(
                  "flex items-center gap-0.5 text-xs justify-end",
                  item.change >= 0 ? "text-leaf" : "text-destructive"
                )}
              >
                {item.change >= 0 ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                <span>
                  {item.change >= 0 ? "+" : ""}
                  {item.change}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
