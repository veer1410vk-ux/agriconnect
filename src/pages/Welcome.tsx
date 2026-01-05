import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { LanguageSelect } from "@/components/ui/language-select";
import { VoiceButton } from "@/components/ui/voice-button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Sprout, ArrowRight, Mic } from "lucide-react";

export default function Welcome() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState("en");
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  return (
    <Layout className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23228B22' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Language Selector - Top Right */}
        <div className="absolute top-4 right-4">
          <LanguageSelect
            value={language}
            onValueChange={setLanguage}
            className="w-[180px]"
          />
        </div>

        {/* Logo and Branding */}
        <div className="flex flex-col items-center mb-12 animate-slide-up">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse-glow" />
            <div className="relative bg-primary p-6 rounded-full shadow-lg">
              <Sprout className="h-16 w-16 text-primary-foreground" />
            </div>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-6 text-center">
            Agriconnect
          </h1>
          <p className="text-muted-foreground text-lg mt-3 text-center max-w-sm">
            Your AI-powered farming companion for smarter agriculture
          </p>
        </div>

        {/* Features Preview */}
        <div className="grid grid-cols-3 gap-4 mb-12 w-full max-w-sm animate-fade-in">
          {[
            { icon: "🌾", label: "Crop Advice" },
            { icon: "🤝", label: "Connect Buyers" },
            { icon: "📍", label: "Find Products" },
          ].map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-4 bg-card rounded-lg border border-border"
            >
              <span className="text-2xl mb-2">{feature.icon}</span>
              <span className="text-xs text-center text-muted-foreground">
                {feature.label}
              </span>
            </div>
          ))}
        </div>

        {/* Voice Assistant Toggle */}
        <div className="flex items-center gap-4 mb-8 p-4 bg-card rounded-lg border border-border animate-fade-in">
          <div className="flex items-center gap-2">
            <Mic className="h-5 w-5 text-primary" />
            <Label htmlFor="voice-toggle" className="text-sm font-medium">
              Voice Assistant
            </Label>
          </div>
          <Switch
            id="voice-toggle"
            checked={voiceEnabled}
            onCheckedChange={setVoiceEnabled}
          />
          {voiceEnabled && (
            <VoiceButton size="sm" className="ml-2" />
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 w-full max-w-sm animate-slide-up">
          <Button
            size="lg"
            className="w-full h-14 text-lg font-semibold touch-target"
            onClick={() => navigate("/signup")}
          >
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-border" />
            <span className="text-sm text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <Button
            variant="outline"
            size="lg"
            className="w-full h-14 text-lg touch-target"
            onClick={() => navigate("/signin")}
          >
            Sign In
          </Button>
        </div>

        {/* Footer */}
        <p className="text-xs text-muted-foreground mt-12 text-center">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </Layout>
  );
}
