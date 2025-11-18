import * as React from "react";
import { cn } from "./utils"; // optional helper if you still have it

type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "none";
type ButtonSize = "sm" | "default" | "lg" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "default",
  size = "default",
  className = "",
  children,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const variants: Record<ButtonVariant, string> = {
    default: "bg-darkBlue text-white hover:bg-extraDarkBlue",
    destructive: "bg-red-600 text-white hover:bg-red-700",
    outline: "border border-gray-300 text-gray-800 hover:bg-gray-200",
    secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200",
    ghost: "bg-gray-200 text-gray-800",
    link: "text-mediumBlue underline-offset-4 hover:underline",
    none: "bg-none text-gray-800"
  };

  const sizes: Record<ButtonSize, string> = {
    sm: "h-8 px-3",
    default: "h-9 px-4",
    lg: "h-10 px-6",
    icon: "p-2 h-9 w-9",
  };

  return (
    <button
      className={cn(baseClasses, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};
