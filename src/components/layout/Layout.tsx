import React from "react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  showHeader?: boolean;
  headerContent?: React.ReactNode;
}

export function Layout({
  children,
  className,
  showHeader = false,
  headerContent,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showHeader && (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-14 items-center">
            {headerContent}
          </div>
        </header>
      )}
      <main className={cn("flex-1 flex flex-col", className)}>
        {children}
      </main>
    </div>
  );
}
