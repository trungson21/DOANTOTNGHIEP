"use client";

import * as React from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import {
  Search,
  X,
  Loader2,
  SearchX,
  RotateCcw,
  SlidersHorizontal,
  ArrowUpDown,
  ChevronRight,
  Home
} from "lucide-react";
import { useInView } from "react-intersection-observer";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { createInfiniteProductDetailsQueryOptions } from "@/lib/tanstack/options/product";
import type { ProductListDetailsApiRequest } from "@/lib/types/product";
import { useDebounceValue } from "@/hooks/use-debounce-value";
import { ProductFilterSheet } from "@/components/layout/search/filter-sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { ProductGridSection } from "@/components/shop/product/product-grid-section";
import { PageHeader } from "@/components/layout/page-header";

export const Route = createFileRoute("/_shop/collection")({
  component: ProductSearchPage
});

function ProductSearchPage() {
  const [keyword, setKeyword] = React.useState("");
  const [debouncedKeyword] = useDebounceValue(keyword, 500);
  const [priceRange, setPriceRange] = React.useState<[number, number]>([0, 50000000]);
  const [minRating, setMinRating] = React.useState<number>(0);
  const [isFilterOpen, setIsFilterOpen] = React.useState(false);
  const [filters, setFilters] = React.useState<ProductListDetailsApiRequest>({
    active: 1,
    sortBy: "id",
    sortDir: "desc",
    paging: { limit: 12 }
  });

  const queryOptions = React.useMemo(
    () => ({
      ...filters,
      keyword: debouncedKeyword,
      priceFrom: priceRange[0],
      priceTo: priceRange[1],
      avgRatingFrom: minRating > 0 ? minRating : undefined,
      avgRatingTo: 5
    }),
    [filters, debouncedKeyword, priceRange, minRating]
  );

  const {
    data: productsPages,
    status,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useInfiniteQuery({
    ...createInfiniteProductDetailsQueryOptions({ opts: queryOptions })
  });

  const { ref: loadMoreRef, inView } = useInView();

  React.useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const products = React.useMemo(
    () => productsPages?.pages.flatMap((page) => page.items) ?? [],
    [productsPages]
  );
  const totalResults = productsPages?.pages[0]?.total ?? 0;

  const resetAllFilters = () => {
    setKeyword("");
    setPriceRange([0, 50000000]);
    setMinRating(0);
    setFilters({ sortBy: "id", sortDir: "desc", active: 1, paging: { limit: 12 } });
  };

  return (
    <div className="bg-background flex min-h-screen flex-col">
      {/* --- HERO / PAGE TITLE SECTION --- */}

      <PageHeader
        title="Bộ sưu tập"
        subtitle="Khám phá tâm hồn của đất sét"
        breadcrumbCurrent="Sản phẩm"
        imageSrc="/slide/slide-3.webp"
      />

      <main className="relative">
        {/* --- STICKY TOOLBAR --- */}
        <div className="bg-background/80 sticky top-0 z-40 border-b backdrop-blur-xl">
          <div className="container mx-auto px-4 py-4 md:px-12">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              {/* Left: Search Bar */}
              <div className="relative w-full md:max-w-md">
                <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <Input
                  placeholder="Tìm kiếm tác phẩm..."
                  className="bg-muted/50 focus-visible:ring-primary/20 h-11 w-full rounded-full border-none pr-10 pl-10 focus-visible:ring-1"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
                <AnimatePresence>
                  {keyword && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setKeyword("")}
                      className="hover:bg-muted absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1"
                    >
                      <X className="size-3" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Right: Actions */}
              <div className="flex w-full items-center justify-between gap-2 md:w-auto">
                <div className="flex items-center gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="h-11 gap-2 rounded-full px-5 text-[10px] font-bold tracking-widest uppercase"
                      >
                        <ArrowUpDown className="size-3" />
                        Sắp xếp
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="min-w-[180px] rounded-xl p-2">
                      <DropdownMenuItem
                        className="rounded-lg text-[10px] font-bold tracking-widest uppercase"
                        onClick={() => setFilters((p) => ({ ...p, sortBy: "id", sortDir: "desc" }))}
                      >
                        Mới nhất
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="rounded-lg text-[10px] font-bold tracking-widest uppercase"
                        onClick={() =>
                          setFilters((p) => ({ ...p, sortBy: "minPrice", sortDir: "asc" }))
                        }
                      >
                        Giá thấp đến cao
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="rounded-lg text-[10px] font-bold tracking-widest uppercase"
                        onClick={() =>
                          setFilters((p) => ({ ...p, sortBy: "maxPrice", sortDir: "desc" }))
                        }
                      >
                        Giá cao đến thấp
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <Button
                    onClick={() => setIsFilterOpen(true)}
                    variant="outline"
                    className="hover:bg-primary h-11 gap-2 rounded-full border-2 px-6 text-[10px] font-bold tracking-widest uppercase transition-all hover:text-white"
                  >
                    <SlidersHorizontal className="size-3" />
                    Lọc
                  </Button>
                </div>

                <div className="text-muted-foreground hidden text-[10px] font-bold tracking-[0.2em] uppercase lg:block">
                  {totalResults} Kết quả
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- PRODUCTS GRID --- */}
        <div className="container mx-auto min-h-[60vh] px-4 py-12 md:px-12">
          <ProductGridSection
            title=""
            products={products}
            status={status}
            error={error}
            onRetry={refetch}
            emptyFallback={
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-24 text-center"
              >
                <div className="bg-muted mb-6 rounded-full p-8">
                  <SearchX className="text-muted-foreground/30 size-12" />
                </div>
                <h3 className="mb-2 font-serif text-2xl font-medium">Không tìm thấy kết quả</h3>
                <p className="text-muted-foreground mb-8 text-sm italic">
                  Hãy thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm của bạn.
                </p>
                <Button
                  onClick={resetAllFilters}
                  variant="outline"
                  className="rounded-full px-8 text-[10px] font-bold tracking-widest uppercase"
                >
                  Xóa tất cả bộ lọc
                </Button>
              </motion.div>
            }
            className="my-0 px-0"
          />

          {/* INFINITE SCROLL TARGET */}
          <div ref={loadMoreRef} className="flex flex-col items-center py-20">
            {isFetchingNextPage ? (
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="text-primary/40 size-6 animate-spin" />
                <span className="text-muted-foreground text-[9px] font-bold tracking-[0.4em] uppercase">
                  Đang tải thêm...
                </span>
              </div>
            ) : !hasNextPage && products.length > 0 ? (
              <div className="text-muted-foreground/40 flex items-center gap-4 text-[9px] font-bold tracking-[0.4em] uppercase">
                <Separator className="w-12" />
                <span>Hết danh sách</span>
                <Separator className="w-12" />
              </div>
            ) : null}
          </div>
        </div>
      </main>

      {/* FILTER DRAWER */}
      <ProductFilterSheet
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
        minRating={minRating}
        onMinRatingChange={setMinRating}
        onReset={resetAllFilters}
      />
    </div>
  );
}
