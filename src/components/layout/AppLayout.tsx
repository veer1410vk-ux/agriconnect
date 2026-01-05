import React from "react";
import { cn } from "@/lib/utils";
import { BottomNavigation } from "@/components/navigation/BottomNavigation";
import { VoiceFAB } from "@/components/navigation/VoiceFAB";

interface AppLayoutProps {
  children: React.ReactNode;
  showBottomNav?: boolean;
  showVoiceFAB?: boolean;
  className?: string;
  onVoiceClick?: () => void;
}

export function AppLayout({
  children,
  showBottomNav = true,
  showVoiceFAB = true,
  className,
  onVoiceClick,
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className={cn("flex-1 pb-20", className)}>
        {children}
      </main>
      {showVoiceFAB && <VoiceFAB onClick={onVoiceClick} />}
      {showBottomNav && <BottomNavigation />}
    </div>
  );
}
