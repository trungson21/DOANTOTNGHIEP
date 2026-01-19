"use client";

import * as React from "react";
import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Loader2, Sparkles } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { createWishlistQueryOptions } from "@/lib/tanstack/options/wishlist";
import { createInfiniteProductDetailsQueryOptions } from "@/lib/tanstack/options/product";
import { ProductGridSection } from "@/components/shop/product/product-grid-section";

export const Route = createFileRoute("/_shop/_p/wishlist")({
  component: WishlistPage
});

function WishlistPage() {
  const { data: wishlist, isLoading: isWishlistLoading } = useQuery(createWishlistQueryOptions());

  const wishlistIds = React.useMemo(
    () => wishlist?.map((item) => item.productId) ?? [],
    [wishlist]
  );

  const {
    data: productsPages,
    status,
    error,
    refetch
  } = useInfiniteQuery({
    ...createInfiniteProductDetailsQueryOptions({
      opts: { ids: wishlistIds, active: 1 }
    }),
    enabled: wishlistIds.length > 0
  });

  const products = React.useMemo(() => {
    return productsPages?.pages.flatMap((page) => page.items) ?? [];
  }, [productsPages]);

  return (
    <div className="bg-card rounded-[2rem] border p-8 shadow-sm md:p-12">
      {/* Header nội bộ của Tab Wishlist */}
      <header className="mb-12 text-center">
        <div className="bg-primary/5 mx-auto mb-4 flex size-16 items-center justify-center rounded-full">
          <Heart className="text-primary fill-primary/20 size-6" />
        </div>
        <h4 className="font-serif text-3xl font-light">Tác phẩm yêu thích</h4>
        <p className="text-muted-foreground mt-2 text-xs tracking-widest uppercase opacity-60">
          Nơi lưu giữ những cảm hứng tâm đắc
        </p>
      </header>

      {/* Grid sản phẩm */}
      <ProductGridSection
        title=""
        products={wishlistIds.length === 0 ? [] : products}
        status={isWishlistLoading ? "loading" : wishlistIds.length === 0 ? "success" : status}
        error={error}
        onRetry={refetch}
        className="my-0 px-0"
        loadingFallback={<WishlistLoadingSkeleton />}
        emptyFallback={<WishlistEmptyState />}
      />
    </div>
  );
}

/** * Skeleton tinh tế hơn
 */
function WishlistLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="space-y-4">
          <div className="bg-muted/30 aspect-[4/5] w-full animate-pulse rounded-2xl" />
          <div className="space-y-2 px-2">
            <div className="bg-muted/50 h-3 w-2/3 animate-pulse rounded" />
            <div className="bg-muted/30 h-2 w-1/3 animate-pulse rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** * Minimal Empty State cho Wishlist
 */
function WishlistEmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="relative mb-6">
        <Heart className="text-muted-foreground/10 size-20 stroke-[1px]" />
        <Sparkles className="text-primary/20 absolute -top-2 -right-2 size-6" />
      </div>
      <h5 className="font-serif text-xl font-light italic">Góc lưu trữ còn trống</h5>
      <p className="text-muted-foreground mt-2 mb-8 max-w-[280px] text-[11px] leading-relaxed tracking-wider uppercase opacity-70">
        Lưu lại những món đồ nghệ thuật để hoàn thiện không gian của bạn.
      </p>
      <Button
        asChild
        variant="outline"
        className="border-primary/20 hover:bg-primary rounded-full px-8 text-[10px] font-bold tracking-widest uppercase transition-all hover:text-white"
      >
        <Link to="/collection">
          <ShoppingBag className="mr-2 size-3" />
          Khám phá cửa hàng
        </Link>
      </Button>
    </motion.div>
  );
}
