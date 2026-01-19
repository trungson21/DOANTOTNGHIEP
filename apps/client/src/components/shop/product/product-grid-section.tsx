"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ProductDetailsDTO } from "@/lib/types/product";
import { ProductCard } from "@/components/shop/product/product-card";
import { QueryBoundary, type QueryStatus } from "@/components/boundary";
import { Button } from "@/components/ui/button";

const sectionVariants = cva("bg-background container mx-auto px-6 md:px-12", {
  variants: {
    spacing: {
      default: "py-16 md:py-24",
      compact: "py-10 md:py-16",
      large: "py-24 md:py-32"
    }
  },
  defaultVariants: {
    spacing: "default"
  }
});

const headerVariants = cva("mb-12 md:mb-16 space-y-3", {
  variants: {
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right"
    }
  },
  defaultVariants: {
    align: "center"
  }
});

interface ProductGridSectionProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof sectionVariants> {
  title: string;
  subtitle?: string;
  // --- Query Props ---
  products: ProductDetailsDTO[] | undefined;
  status: QueryStatus;
  error?: any;
  onRetry?: () => void;
  // -------------------
  limit?: number;
  viewAllText?: string;
  onViewAllClick?: () => void;
  headerAlign?: "left" | "center" | "right";
  loadingFallback?: React.ReactNode;
  emptyFallback?: React.ReactNode;
}

const ProductGridSection = React.forwardRef<HTMLElement, ProductGridSectionProps>(
  (
    {
      title,
      subtitle,
      products,
      status,
      error,
      onRetry,
      limit,
      viewAllText,
      onViewAllClick,
      headerAlign = "center",
      className,
      spacing,
      loadingFallback,
      emptyFallback,
      ...props
    },
    ref
  ) => {
    return (
      <section ref={ref} className={cn(sectionVariants({ spacing, className }))} {...props}>
        {/* Header Section */}
        <div className={cn(headerVariants({ align: headerAlign }))}>
          <h2 className="font-serif text-4xl font-light tracking-tight md:text-5xl">{title}</h2>
          {subtitle && (
            <p className="text-muted-foreground mx-auto mt-4 max-w-2xl font-sans text-sm md:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {/* Content Section with Boundary */}
        <QueryBoundary
          data={products}
          status={status}
          emptyFallback={emptyFallback}
          error={error}
          onRetry={onRetry}
          loadingFallback={loadingFallback}
        >
          {(data) => {
            const displayedProducts = limit ? data.slice(0, limit) : data;

            return (
              <div className="space-y-12">
                <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.id} showVariantPicker={false} product={product} />
                  ))}
                </div>

                {/* View All Button - Thủ công hơn style link cũ */}
                {viewAllText && (
                  <div
                    className={cn(
                      "flex pt-4",
                      headerAlign === "center"
                        ? "justify-center"
                        : headerAlign === "right"
                          ? "justify-end"
                          : "justify-start"
                    )}
                  >
                    <Button
                      variant="outline"
                      onClick={onViewAllClick}
                      className="border-primary/10 hover:bg-primary/5 rounded-full px-8 font-sans text-[11px] font-bold tracking-[0.2em] uppercase"
                    >
                      {viewAllText}
                    </Button>
                  </div>
                )}
              </div>
            );
          }}
        </QueryBoundary>
      </section>
    );
  }
);

ProductGridSection.displayName = "ProductGridSection";

export { ProductGridSection };
