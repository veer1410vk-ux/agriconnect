import React from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface QuickAction {
  icon: LucideIcon;
  label: string;
  path: string;
  color: string;
  iconColor?: string;
}

interface QuickActionsProps {
  actions: QuickAction[];
  className?: string;
}

export function QuickActions({ actions, className }: QuickActionsProps) {
  const navigate = useNavigate();

  return (
    <div className={cn("grid grid-cols-3 gap-3", className)}>
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={() => navigate(action.path)}
          className={cn(
            "p-4 rounded-xl shadow-md flex flex-col items-center gap-2 transition-all duration-200 hover:scale-105 active:scale-95 touch-target",
            action.color
          )}
        >
          <action.icon className={cn("h-6 w-6", action.iconColor || "text-foreground")} />
          <span className="text-xs font-medium text-foreground text-center leading-tight">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  );
}
