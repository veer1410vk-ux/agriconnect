import React from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface UserTypeCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function UserTypeCard({
  icon: Icon,
  title,
  description,
  selected = false,
  onClick,
  className,
}: UserTypeCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-center p-6 rounded-lg border-2 transition-all duration-300 touch-target",
        "hover:border-primary hover:bg-primary/5",
        selected
          ? "border-primary bg-primary/10 shadow-md"
          : "border-border bg-card",
        className
      )}
    >
      <div
        className={cn(
          "p-3 rounded-full mb-3 transition-colors",
          selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
        )}
      >
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="font-heading font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground text-center mt-1">
        {description}
      </p>
    </button>
  );
}
