"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { formatVnd } from "@/lib/format";

/**
 * Variants cho Price - Tập trung vào sự tinh tế của Typography
 */
const priceVariants = cva("inline-flex items-baseline font-sans tabular-nums", {
  variants: {
    variant: {
      default: "text-foreground font-semibold",
      muted: "text-muted-foreground font-normal",
      original: "text-muted-foreground/50 line-through font-light decoration-muted-foreground/30",
      discount: "text-destructive font-bold tracking-tight",
      hero: "text-3xl md:text-4xl font-serif font-medium tracking-tighter text-foreground"
    },
    size: {
      xs: "text-[10px] sm:text-xs",
      sm: "text-xs sm:text-sm",
      md: "text-sm sm:text-base",
      lg: "text-base sm:text-lg",
      xl: "text-xl sm:text-2xl",
      "2xl": "text-2xl sm:text-3xl"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "md"
  }
});

export interface PriceProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof priceVariants> {
  value: number;
}

export function Price({ value, variant, size, className, ...props }: PriceProps) {
  const Tag = variant === "original" ? "del" : "span";

  return (
    <Tag className={cn(priceVariants({ variant, size }), className)} {...props}>
      {formatVnd(value)}
    </Tag>
  );
}

const discountBadgeVariants = cva(
  "inline-flex items-center justify-center font-sans font-bold uppercase transition-all select-none leading-none",
  {
    variants: {
      variant: {
        solid: "bg-destructive text-destructive-foreground border-none",
        outline: "border border-destructive text-destructive bg-transparent",
        ghost: "bg-destructive/10 text-destructive dark:bg-destructive/20",
        glass: "bg-white/70 backdrop-blur-md text-destructive border border-white/20 shadow-sm",
        minimal: "text-destructive p-0 tracking-widest text-[10px]"
      },
      size: {
        // Tối ưu lại padding và size để text nằm lọt lòng
        sm: "text-[7px] px-1.5 py-0.5",
        md: "text-[9px] px-2 py-1",
        lg: "text-[11px] px-3 py-1.5"
      },
      shape: {
        square: "rounded-none",
        rounded: "rounded-md",
        pill: "rounded-full",
        // Circle yêu cầu size cố định để không bị biến dạng thành oval
        circle: "rounded-full aspect-square p-0 flex-col"
      }
    },
    compoundVariants: [
      { shape: "circle", size: "sm", className: "w-8 h-8 text-[8px]" },
      { shape: "circle", size: "md", className: "w-10 h-10 text-[10px]" },
      { shape: "circle", size: "lg", className: "w-12 h-12 text-[12px]" }
    ],
    defaultVariants: {
      variant: "solid",
      size: "md",
      shape: "rounded"
    }
  }
);

interface DiscountBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof discountBadgeVariants> {
  percentage: number;
}

export function DiscountBadge({
  percentage,
  variant,
  size,
  shape,
  className,
  ...props
}: DiscountBadgeProps) {
  if (percentage <= 0) return null;

  return (
    <div className={cn(discountBadgeVariants({ variant, size, shape }), className)} {...props}>
      <span className="flex items-center justify-center tracking-tighter">-{percentage}%</span>
    </div>
  );
}

/**
 * Compound Component: PriceGroup
 * Tự động tính toán logic giảm giá và hiển thị giá gốc/giá hiện tại
 */
interface PriceGroupProps {
  current: number;
  original?: number;
  className?: string;
  size?: VariantProps<typeof priceVariants>["size"];
  showBadge?: boolean;
}

export function PriceGroup({
  current,
  original,
  size = "md",
  className,
  showBadge = false
}: PriceGroupProps) {
  const hasDiscount = original && original > current;
  const discountPercent = hasDiscount ? Math.round(((original - current) / original) * 100) : 0;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", className)}>
      <Price value={current} size={size} variant={hasDiscount ? "discount" : "default"} />

      {hasDiscount && (
        <>
          <Price value={original} size={size === "xl" ? "md" : "xs"} variant="original" />
          {showBadge && (
            <DiscountBadge percentage={discountPercent} variant="minimal" className="ml-1" />
          )}
        </>
      )}
    </div>
  );
}
