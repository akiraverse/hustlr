import * as React from "react";
import { cn } from "./utils"; // keep this if you already have a cn() utility

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  className = "",
  variant = "default",
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 gap-1 overflow-hidden transition-[color,box-shadow] focus-visible:ring-[3px]";

  const variants: Record<BadgeVariant, string> = {
    default:
      "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
    secondary:
      "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/90",
    destructive:
      "border-transparent bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60",
    outline:
      "text-foreground border border-border hover:bg-accent hover:text-accent-foreground",
  };

  return (
    <span
      data-slot="badge"
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    />
  );
}
