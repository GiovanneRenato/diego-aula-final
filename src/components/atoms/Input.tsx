import React, { InputHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export interface InputProps extends React.ComponentPropsWithoutRef<"input"> {
  label?: string;
}

export const Input = ({ label, className, ...props }: InputProps) => (
  <div className="input-group w-full space-y-2 mb-6">
    {label && (
      <label className="label block text-[13px] font-semibold text-zinc-500 ml-1 uppercase tracking-[0.5px]">
        {label}
      </label>
    )}
    <input
      {...props}
      className={cn(
        "text-input w-full bg-[#09090b]/60 border border-zinc-800 rounded-xl px-[18px] py-[14px] text-white text-[15px]",
        "focus:outline-none focus:ring-2 focus:ring-cyan-vibe/50 focus:border-cyan-vibe/50",
        "transition-all placeholder:text-zinc-600 backdrop-blur-sm",
        className
      )}
    />
  </div>
);
