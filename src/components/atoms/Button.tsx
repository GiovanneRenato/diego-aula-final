import React from "react";
import { cn } from "../../lib/utils";

export interface ButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  variant?: 'primary' | 'outline';
}

export const Button = ({ children, variant = 'primary', className, ...props }: ButtonProps) => {
  const variants = {
    primary: "bg-cyan-500 hover:bg-cyan-400 text-black font-bold shadow-[0_0_20px_-5px_rgba(6,182,212,0.5)]",
    outline: "bg-transparent border border-zinc-700 hover:bg-zinc-800 text-zinc-300"
  };

  return (
    <button
      {...props}
      className={cn(
        "px-6 py-3 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2",
        variants[variant],
        className
      )}
    >
      {children}
    </button>
  );
};
