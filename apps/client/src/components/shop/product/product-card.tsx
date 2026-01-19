"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useAtom } from "jotai";
import { cva, type VariantProps } from "class-variance-authority";
import { Link } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";

import { cn } from "@/lib/utils";
import { ImageWithFallback } from "@/components/image/image-with-fallback";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { AspectRatio } from "@/components/ui/aspect-ratio";

import { useCartStore } from "@/lib/stores/cart";
// import { quickViewProductIdAtom } from "@/lib/atom/quickview";
import type { ProductDetailsDTO } from "@/lib/types/product";
import {
  createAddToWishlistMutationOptions,
  createRemoveFromWishlistMutationOptions,
  createWishlistQueryOptions
} from "@/lib/tanstack/options/wishlist";
import { DiscountBadge, PriceGroup } from "@/components/shop/product/price";
import { RatingBadge } from "@/components/shop/product/rating";
import { VariantPicker } from "@/components/shop/product/variant-picker";
import { quickViewId } from "@/lib/atom/product";

/**
 * Cấu hình các biến thể của Card để dễ dàng tái sử dụng
 */
const productCardVariants = cva("group bg-background relative flex w-full flex-col", {
  variants: {
    variant: {
      default: "border-none",
      bordered: "border rounded-2xl p-2",
      ghost: "bg-transparent"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});

interface ProductCardProps
  extends HTMLMotionProps<"div">, VariantProps<typeof productCardVariants> {
  product: ProductDetailsDTO;
  showVariantPicker?: boolean;
}

const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
  ({ product, className, variant, showVariantPicker = true, ...props }, ref) => {
    const [, setSelectedId] = useAtom(quickViewId);
    const addToCart = useCartStore((s) => s.addToCart);

    const [isHovered, setIsHovered] = React.useState(false);
    // --- Logic Giá & Giảm giá ---
    const discountPercent =
      product.originalMinPrice > product.minPrice
        ? Math.round(
            ((product.originalMinPrice - product.minPrice) / product.originalMinPrice) * 100
          )
        : 0;

    // --- Quản lý Variant (Size/Color) ---
    const [selectedOptions, setSelectedOptions] = React.useState<Record<string, string>>(() => {
      const firstVariant = product.variants?.[0];
      return firstVariant ? { ...firstVariant.options } : {};
    });

    const activeVariant = React.useMemo(() => {
      return product.variants.find((v) =>
        Object.entries(selectedOptions).every(([key, value]) => v.options[key] === value)
      );
    }, [selectedOptions, product]);

    const isOutOfStock = !product?.variants?.length || product.variants.every((v) => v.stock <= 0);
    const canBuy = !isOutOfStock && (activeVariant?.stock ?? 0) > 0;

    // --- Logic Wishlist (Yêu thích) ---
    const { data: wishlist } = useQuery(createWishlistQueryOptions());
    const isFavorited = wishlist?.some((item) => item.productId === product.id) ?? false;

    const addToWishList = useMutation({ ...createAddToWishlistMutationOptions() });
    const removeFromWishList = useMutation({ ...createRemoveFromWishlistMutationOptions() });

    const handleToggleWishlist = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (addToWishList.isPending || removeFromWishList.isPending) return;
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      isFavorited
        ? removeFromWishList.mutate({ productId: product.id })
        : addToWishList.mutate({ productId: product.id });
    };

    return (
      <TooltipProvider delayDuration={0}>
        <motion.div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          ref={ref}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className={cn(productCardVariants({ variant, className }))}
          {...props}
        >
          {/* Phần Hình ảnh & Lớp phủ (Media Section) */}
          <div className="bg-secondary/10 relative overflow-hidden rounded-2xl">
            <Link to="/product/$id" params={{ id: String(product.id) }}>
              <AspectRatio ratio={3 / 4}>
                <ImageWithFallback
                  src={product.thumbnail || undefined}
                  alt={product.name}
                  fill
                  className="transition-transform duration-1000 ease-out group-hover:scale-110"
                />
              </AspectRatio>
            </Link>

            {/* Badges Floating (Góc trái) */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
              {discountPercent > 0 && (
                <DiscountBadge
                  percentage={discountPercent}
                  shape="circle"
                  variant="glass"
                  className="border-destructive/30 -rotate-12 border-dashed shadow-md"
                  size="lg"
                />
              )}
            </div>

            {/* Nút hành động nhanh (Góc phải) */}
            <div className="absolute top-3 right-3 z-30 flex flex-col gap-2">
              {[
                {
                  id: "wishlist",
                  icon: <Heart className={cn("size-4", isFavorited && "fill-current")} />,
                  onClick: handleToggleWishlist,
                  active: isFavorited,
                  label: isFavorited ? "Xóa khỏi yêu thích" : "Yêm thích",
                  color: "hover:text-red-500",
                  activeColor: "text-red-500"
                },
                {
                  id: "quickview",
                  icon: <Eye className="size-4" />,
                  onClick: (e: React.MouseEvent) => {
                    e.preventDefault();
                    setSelectedId(product.id);
                  },
                  active: false,
                  label: "Xem nhanh",
                  color: "hover:text-primary",
                  activeColor: "text-primary/60"
                }
              ].map((action, index) => (
                <motion.div
                  key={action.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    x: isHovered ? 0 : 20
                  }}
                  transition={{
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                  }}
                >
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="secondary"
                        size="icon"
                        onClick={action.onClick}
                        className={cn(
                          "h-9 w-9 rounded-full border border-white/40 shadow-sm transition-all duration-300",
                          "bg-white/70 backdrop-blur-md hover:scale-110 hover:shadow-md",
                          action.active ? action.activeColor : "text-primary/60",
                          !action.active && action.color
                        )}
                      >
                        {action.icon}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent
                      side="left"
                      className="text-[10px] font-medium tracking-wider uppercase"
                    >
                      {action.label}
                    </TooltipContent>
                  </Tooltip>
                </motion.div>
              ))}
            </div>

            {/* Overlay Tương tác (Trượt từ dưới lên khi hover) */}
            <div className="absolute inset-x-0 bottom-0 z-20 translate-y-full p-2 transition-transform duration-500 ease-in-out group-hover:translate-y-0 md:p-4">
              <div className="glass flex flex-col gap-2 rounded-xl border border-white/20 p-2 shadow-2xl md:gap-3 md:p-4">
                {/* Chỉ hiện VariantPicker trên màn hình MD trở lên để tránh tràn màn hình nhỏ */}
                {showVariantPicker && product.attributes?.length > 0 && (
                  <div className="hidden md:block">
                    {product.attributes.map((attr) => (
                      <VariantPicker
                        key={attr.id}
                        label={attr.name}
                        variant="button"
                        value={selectedOptions[attr.fieldName]}
                        options={attr.options}
                        onChange={(val) =>
                          setSelectedOptions((prev) => ({ ...prev, [attr.fieldName]: val }))
                        }
                      />
                    ))}
                  </div>
                )}

                {/* Nút Add to Cart - Tối ưu Layout */}
                <Button
                  onClick={(e) => {
                    e.preventDefault();
                    if (canBuy && activeVariant) {
                      addToCart(activeVariant.productId, activeVariant.id, 1, activeVariant.stock);
                    }
                  }}
                  disabled={!canBuy}
                  className={cn(
                    "h-9 w-full rounded-lg px-2 font-bold tracking-tight uppercase shadow-lg md:h-10 md:text-[10px] md:tracking-widest",
                    "flex items-center justify-center gap-1"
                  )}
                >
                  <ShoppingBag className="size-3.5 shrink-0" />
                  <span className="truncate text-[9px] md:text-[10px]">
                    {isOutOfStock ? "Hết hàng" : "Thêm vào giỏ"}
                  </span>
                </Button>
              </div>
            </div>
          </div>

          {/* Thông tin sản phẩm (Info Section) */}
          <Link
            to="/product/$id"
            params={{ id: String(product.id) }}
            className="mt-4 space-y-2 px-1"
          >
            <div className="space-y-1">
              <p className="text-muted-foreground/50 font-sans text-[9px] font-bold tracking-[0.2em] uppercase">
                {product.categoryName || "Premium Craft"}
              </p>
              <h3 className="text-primary group-hover:text-primary/70 font-serif text-lg leading-tight font-medium transition-colors">
                {product.name}
              </h3>
            </div>

            <PriceGroup current={product.minPrice} original={product.originalMinPrice} size="md" />
          </Link>
        </motion.div>
      </TooltipProvider>
    );
  }
);

ProductCard.displayName = "ProductCard";

export { ProductCard, productCardVariants };
