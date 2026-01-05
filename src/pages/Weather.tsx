import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Cloud, 
  Sun, 
  CloudRain, 
  Wind, 
  Droplets, 
  Thermometer,
  Calendar,
  AlertTriangle,
  Sprout,
  ArrowLeft
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// Mock weather data
const currentWeather = {
  temperature: 28,
  condition: "Partly Cloudy",
  humidity: 65,
  windSpeed: 12,
  uvIndex: 6,
  precipitation: 20,
};

const forecast = [
  { day: "Today", high: 30, low: 22, condition: "sunny", precipitation: 10 },
  { day: "Tomorrow", high: 28, low: 21, condition: "cloudy", precipitation: 30 },
  { day: "Wednesday", high: 25, low: 19, condition: "rainy", precipitation: 80 },
  { day: "Thursday", high: 27, low: 20, condition: "cloudy", precipitation: 40 },
  { day: "Friday", high: 29, low: 22, condition: "sunny", precipitation: 5 },
  { day: "Saturday", high: 31, low: 23, condition: "sunny", precipitation: 0 },
  { day: "Sunday", high: 30, low: 22, condition: "cloudy", precipitation: 25 },
];

const farmingRecommendations = [
  {
    icon: Sprout,
    title: "Ideal for Planting",
    description: "Weather conditions are favorable for transplanting seedlings",
    priority: "high",
  },
  {
    icon: Droplets,
    title: "Irrigation Advisory",
    description: "Reduce watering by 30% due to expected rainfall",
    priority: "medium",
  },
  {
    icon: AlertTriangle,
    title: "Pest Alert",
    description: "Humid conditions may increase pest activity. Monitor crops closely",
    priority: "high",
  },
];

const seasonalPredictions = [
  { month: "January", rainfall: "High", temperature: "Cool", suitability: "Rabi crops" },
  { month: "February", rainfall: "Medium", temperature: "Moderate", suitability: "Harvest season" },
  { month: "March", rainfall: "Low", temperature: "Warm", suitability: "Summer prep" },
];

const getWeatherIcon = (condition: string) => {
  switch (condition) {
    case "sunny":
      return <Sun className="h-6 w-6 text-accent" />;
    case "rainy":
      return <CloudRain className="h-6 w-6 text-primary" />;
    case "cloudy":
      return <Cloud className="h-6 w-6 text-muted-foreground" />;
    default:
      return <Sun className="h-6 w-6 text-accent" />;
  }
};

export default function Weather() {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-6 pb-8">
          <div className="flex items-center gap-3 mb-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => navigate(-1)}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-heading font-bold">Weather Details</h1>
          </div>
          
          {/* Current Weather Card */}
          <div className="bg-primary-foreground/10 backdrop-blur rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-80">Current Weather</p>
                <p className="text-5xl font-bold">{currentWeather.temperature}°C</p>
                <p className="text-lg">{currentWeather.condition}</p>
              </div>
              <Sun className="h-20 w-20 opacity-80" />
            </div>
            
            <div className="grid grid-cols-4 gap-4 mt-6">
              <div className="text-center">
                <Droplets className="h-5 w-5 mx-auto mb-1 opacity-80" />
                <p className="text-xs opacity-60">Humidity</p>
                <p className="font-semibold">{currentWeather.humidity}%</p>
              </div>
              <div className="text-center">
                <Wind className="h-5 w-5 mx-auto mb-1 opacity-80" />
                <p className="text-xs opacity-60">Wind</p>
                <p className="font-semibold">{currentWeather.windSpeed} km/h</p>
              </div>
              <div className="text-center">
                <Thermometer className="h-5 w-5 mx-auto mb-1 opacity-80" />
                <p className="text-xs opacity-60">UV Index</p>
                <p className="font-semibold">{currentWeather.uvIndex}</p>
              </div>
              <div className="text-center">
                <CloudRain className="h-5 w-5 mx-auto mb-1 opacity-80" />
                <p className="text-xs opacity-60">Rain</p>
                <p className="font-semibold">{currentWeather.precipitation}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 -mt-4 space-y-6">
          {/* 7-Day Forecast */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-primary" />
                7-Day Forecast
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {forecast.map((day, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 border-b border-border/50 last:border-0"
                  >
                    <div className="flex items-center gap-3 min-w-[100px]">
                      <span className="text-sm font-medium">{day.day}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {getWeatherIcon(day.condition)}
                      <span className="text-xs text-muted-foreground capitalize">
                        {day.condition}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Droplets className="h-3 w-3 text-primary" />
                      <span className="text-xs text-muted-foreground">
                        {day.precipitation}%
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-medium">{day.high}°</span>
                      <span className="text-muted-foreground"> / {day.low}°</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Agricultural Alerts */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle className="h-5 w-5 text-accent" />
                Farming Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {farmingRecommendations.map((rec, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                >
                  <div className={`p-2 rounded-full ${
                    rec.priority === "high" ? "bg-accent/20" : "bg-primary/20"
                  }`}>
                    <rec.icon className={`h-4 w-4 ${
                      rec.priority === "high" ? "text-accent" : "text-primary"
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-sm">{rec.title}</h4>
                      <Badge 
                        variant={rec.priority === "high" ? "destructive" : "secondary"}
                        className="text-xs"
                      >
                        {rec.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {rec.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Seasonal Predictions */}
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sprout className="h-5 w-5 text-primary" />
                Seasonal Outlook
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {seasonalPredictions.map((pred, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <span className="font-medium text-sm">{pred.month}</span>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-muted-foreground">
                        Rain: <span className="text-foreground">{pred.rainfall}</span>
                      </span>
                      <span className="text-muted-foreground">
                        Temp: <span className="text-foreground">{pred.temperature}</span>
                      </span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {pred.suitability}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
