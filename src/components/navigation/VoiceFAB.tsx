import React from "react";
import { cn } from "@/lib/utils";
import { Mic } from "lucide-react";

interface VoiceFABProps {
  onClick?: () => void;
  isListening?: boolean;
  className?: string;
}

export function VoiceFAB({ onClick, isListening = false, className }: VoiceFABProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "fixed bottom-24 right-4 z-50 h-14 w-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 touch-target",
        isListening
          ? "bg-destructive text-destructive-foreground animate-pulse-glow"
          : "bg-primary text-primary-foreground hover:shadow-glow hover:scale-105 active:scale-95",
        className
      )}
      aria-label={isListening ? "Stop listening" : "Start voice assistant"}
    >
      <Mic className={cn("h-6 w-6", isListening && "animate-pulse")} />
      {isListening && (
        <span className="absolute inset-0 rounded-full bg-destructive/30 animate-ping" />
      )}
    </button>
  );
}
