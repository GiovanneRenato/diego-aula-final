import React from "react";
import { cn } from "../../lib/utils";

export interface ButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  variant?: 'primary' | 'outline';
}

export const Button = ({ children, variant = 'primary', className, ...props }: ButtonProps) => {
  const variants = {
    primary: "primary-btn bg-cyan-vibe text-bg font-bold rounded-[16px] py-[18px] text-[16px] shadow-[0_0_20px_-5px_rgba(6,182,212,0.5)]",
    outline: "bg-transparent border border-zinc-700 hover:bg-zinc-800 text-zinc-300 rounded-[16px] py-[18px] text-[16px]"
  };

  return (
    <button
      {...props}
      className={cn(
        "transition-all active:scale-95 flex items-center justify-center gap-[10px] w-full cursor-pointer",
        variants[variant],
        className
      )}
    >
      {children}
    </button>
  );
};
