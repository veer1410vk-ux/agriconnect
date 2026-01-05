import React from "react";
import { cn } from "@/lib/utils";
import { Sun, Cloud, CloudRain, CloudSnow, Wind, Thermometer } from "lucide-react";

interface WeatherWidgetProps {
  temperature?: number;
  condition?: "sunny" | "cloudy" | "rainy" | "snowy" | "windy";
  description?: string;
  humidity?: number;
  className?: string;
}

const weatherIcons = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  snowy: CloudSnow,
  windy: Wind,
};

const weatherColors = {
  sunny: "text-secondary",
  cloudy: "text-muted-foreground",
  rainy: "text-accent",
  snowy: "text-accent",
  windy: "text-muted-foreground",
};

export function WeatherWidget({
  temperature = 28,
  condition = "sunny",
  description = "Good for farming",
  humidity = 65,
  className,
}: WeatherWidgetProps) {
  const WeatherIcon = weatherIcons[condition];

  return (
    <div
      className={cn(
        "bg-primary-foreground/10 backdrop-blur rounded-xl p-4",
        className
      )}
    >
      <div className="flex items-center gap-4">
        <div className="relative">
          <WeatherIcon className={cn("h-14 w-14", weatherColors[condition])} />
          {condition === "sunny" && (
            <div className="absolute inset-0 animate-pulse-glow">
              <WeatherIcon className="h-14 w-14 text-secondary/30 blur-sm" />
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-primary-foreground">
              {temperature}
            </span>
            <span className="text-lg text-primary-foreground/80">°C</span>
          </div>
          <p className="text-sm text-primary-foreground/70 capitalize">
            {condition}, {description}
          </p>
        </div>

        <div className="flex flex-col items-end gap-1 text-primary-foreground/70">
          <div className="flex items-center gap-1 text-sm">
            <Thermometer className="h-4 w-4" />
            <span>{humidity}%</span>
          </div>
          <span className="text-xs">Humidity</span>
        </div>
      </div>
    </div>
  );
}
