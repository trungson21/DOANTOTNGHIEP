"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const ratingBadgeVariants = cva(
  "inline-flex items-center justify-center transition-all shrink-0 select-none overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground border-none",
        secondary: "bg-secondary text-secondary-foreground border-none",
        outline: "border border-input bg-background text-foreground",
        ghost: "bg-primary/5 text-primary",
        minimal: "bg-transparent p-0 text-foreground font-medium",
        star: "bg-amber-400/10 text-amber-600 dark:bg-amber-400/20 dark:text-amber-400 backdrop-blur-sm border-none",
        glass: "bg-white/70 backdrop-blur-md border border-white/20 text-primary shadow-sm"
      },
      size: {
        xs: "text-[10px] px-1.5 py-0.5 gap-0.5",
        sm: "text-[11px] px-2 py-0.5 gap-1",
        md: "text-xs px-2.5 py-1 gap-1",
        lg: "text-sm px-3 py-1.5 gap-1"
      },
      shape: {
        square: "rounded-none",
        rounded: "rounded-md",
        pill: "rounded-full",
        circle: "rounded-full aspect-square p-0 flex-row leading-none"
      }
    },
    // Áp dụng logic Fixed Size cho Circle giống hệt DiscountBadge
    compoundVariants: [
      { shape: "circle", size: "xs", className: "w-7 h-7 sm:w-8 sm:h-8" },
      { shape: "circle", size: "sm", className: "w-8 h-8 sm:w-9 sm:h-9" },
      { shape: "circle", size: "md", className: "w-10 h-10 sm:w-11 sm:h-11" },
      { shape: "circle", size: "lg", className: "w-12 h-12 sm:w-13 h-13" }
    ],
    defaultVariants: {
      variant: "outline",
      size: "md",
      shape: "rounded"
    }
  }
);

export interface RatingBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof ratingBadgeVariants> {
  rating: number;
  maxRating?: number;
  showIcon?: boolean;
  count?: number;
}

export function RatingBadge({
  rating,
  maxRating = 5,
  showIcon = true,
  count,
  variant,
  size,
  shape,
  className,
  ...props
}: RatingBadgeProps) {
  const displayRating = Math.min(rating, maxRating).toFixed(1);
  const isCircle = shape === "circle";

  return (
    <div className={cn("flex items-center gap-1.5", isCircle && "flex-col")}>
      <div className={cn(ratingBadgeVariants({ variant, size, shape }), className)} {...props}>
        <div className="flex items-center justify-center gap-0.5 tracking-tighter">
          {showIcon && (
            <Star
              className={cn(
                "shrink-0 fill-current",
                // Tự động scale icon dựa theo size của circle
                size === "xs" ? "size-2.5" : size === "sm" ? "size-3" : "size-3.5"
              )}
            />
          )}
          <span className={cn("font-bold tabular-nums", isCircle && "text-[9px] sm:text-[10px]")}>
            {displayRating}
          </span>
        </div>
      </div>

      {/* Số lượng đánh giá (nếu có) sẽ nằm dưới vòng tròn */}
      {count !== undefined && (
        <span
          className={cn(
            "text-muted-foreground font-light italic",
            isCircle ? "mt-0.5 text-[8px]" : "text-[10px]"
          )}
        >
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  );
}
