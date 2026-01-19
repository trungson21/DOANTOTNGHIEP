"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const pickerVariants = cva(
  "relative flex items-center justify-center transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-20",
  {
    variants: {
      variant: {
        button:
          "min-w-[48px] border px-4 py-2 text-[11px] font-bold uppercase tracking-widest rounded-md",
        pill: "px-5 py-1.5 border rounded-full text-[10px] font-medium tracking-wide"
      },
      state: {
        inactive:
          "border-border text-muted-foreground hover:border-primary hover:text-primary bg-transparent",
        active: "border-primary bg-primary text-primary-foreground shadow-sm",
        disabled: "border-dashed grayscale"
      }
    },
    defaultVariants: {
      variant: "button",
      state: "inactive"
    }
  }
);

interface VariantPickerProps extends VariantProps<typeof pickerVariants> {
  label: string;
  value: string;
  options: { id: number | string; value: string; disabled?: boolean }[];
  onChange: (value: string) => void;
  className?: string;
}

export function VariantPicker({
  label,
  value,
  options,
  onChange,
  variant,
  className
}: VariantPickerProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <span className="text-primary/60 text-[10px] font-bold tracking-[0.2em] uppercase">
          {label}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isSelected = value === opt.value;
          const state = opt.disabled ? "disabled" : isSelected ? "active" : "inactive";

          return (
            <button
              key={opt.id}
              type="button"
              disabled={opt.disabled}
              onClick={() => onChange(opt.value)}
              className={cn(pickerVariants({ variant, state }))}
            >
              <span className="relative z-10">{opt.value}</span>

              {isSelected && (
                <motion.div
                  layoutId={`active-pill-${label}`}
                  className="absolute inset-0 z-0 rounded-[inherit]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

VariantPicker.displayName = "VariantPicker";
