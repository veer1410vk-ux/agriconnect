import React from "react";
import { cn } from "@/lib/utils";
import { Mic, MicOff } from "lucide-react";
import { Button } from "./button";

interface VoiceButtonProps {
  isListening?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "h-10 w-10",
  md: "h-12 w-12",
  lg: "h-14 w-14",
};

const iconSizes = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

export function VoiceButton({
  isListening = false,
  onClick,
  disabled = false,
  className,
  size = "md",
}: VoiceButtonProps) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "rounded-full p-0 transition-all duration-300",
        sizeClasses[size],
        isListening && "bg-primary text-primary-foreground shadow-glow animate-pulse-glow",
        !isListening && "hover:bg-primary/10 hover:border-primary",
        className
      )}
      aria-label={isListening ? "Stop listening" : "Start voice input"}
    >
      {isListening ? (
        <MicOff className={iconSizes[size]} />
      ) : (
        <Mic className={iconSizes[size]} />
      )}
    </Button>
  );
}
