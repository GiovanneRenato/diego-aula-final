import React, { InputHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export interface InputProps extends React.ComponentPropsWithoutRef<"input"> {
  label?: string;
}

export const Input = ({ label, className, ...props }: InputProps) => (
  <div className="w-full space-y-2">
    {label && <label className="text-sm font-medium text-zinc-400 ml-1">{label}</label>}
    <input
      {...props}
      className={cn(
        "w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-100",
        "focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50",
        "transition-all placeholder:text-zinc-600 backdrop-blur-sm",
        className
      )}
    />
  </div>
);
