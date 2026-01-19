"use client";

import * as React from "react";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useAtom } from "jotai";

import { createInfiniteProductDetailsQueryOptions } from "@/lib/tanstack/options/product";
import { ProductCard } from "@/components/shop/product/product-card";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useDebounceValue } from "@/hooks/use-debounce-value";
import { searchOpenAtom } from "@/lib/atom/search";
import { cn } from "@/lib/utils";

const FEATURED_KEYWORDS = [
  "Gốm vuốt tay",
  "Sợi tự nhiên",
  "Gỗ lũa nguyên khối",
  "Đan lát thủ công",
  "Tranh thêu tay",
  "Nến thơm thực vật",
  "Chế tác khảm xà cừ",
  "Đồ da thủ công"
];

export function SearchDialog() {
  const [open, setOpen] = useAtom(searchOpenAtom);
  const [keyword, setKeyword] = React.useState("");
  const [debouncedKeyword] = useDebounceValue(keyword, 500);

  const inputRef = React.useRef<HTMLInputElement>(null);

  const { data: productsPages, isLoading } = useInfiniteQuery({
    ...createInfiniteProductDetailsQueryOptions({
      opts: { keyword: debouncedKeyword }
    }),
    enabled: open
  });

  const products = React.useMemo(() => {
    return productsPages?.pages.flatMap((page) => page.items).slice(0, 10) ?? [];
  }, [productsPages]);

  React.useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 150);
    } else {
      setKeyword("");
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className={cn(
          "border-none bg-[#faf9f6] p-0 shadow-none outline-none",
          "m-0 flex h-screen w-full max-w-none flex-col gap-0 overflow-hidden rounded-none p-0 transition-all duration-500 lg:max-w-[1400px] xl:max-w-[1600px]"
        )}
      >
        {/* 1. Header Section - Mở rộng Padding */}
        <div className="shrink-0 border-b border-stone-100 bg-white px-6 py-10 md:px-12 lg:px-24">
          <div className="mx-auto max-w-[110rem]">
            {" "}
            {/* Tăng max-width cực đại */}
            <div className="mb-12 flex items-center justify-between">
              <div className="space-y-1">
                <DialogTitle className="font-serif text-4xl font-light tracking-tight text-stone-900 italic">
                  Bộ sưu tập tìm kiếm
                </DialogTitle>
                <p className="text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">
                  Handcrafted & Unique Artistry
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                className="size-14 rounded-full border border-stone-100 transition-all hover:rotate-90 hover:bg-stone-50"
              >
                <X className="size-6 stroke-[1px]" />
              </Button>
            </div>
            <div className="group relative max-w-4xl">
              {" "}
              {/* Giữ Input gọn lại một chút ở giữa để dễ đọc */}
              <Search className="absolute top-1/2 left-0 size-7 -translate-y-1/2 stroke-[1px] text-stone-300 transition-colors group-focus-within:text-stone-950" />
              <Input
                ref={inputRef}
                placeholder="Tìm chất liệu, kỹ thuật hoặc nghệ nhân..."
                className="h-24 w-full border-b border-none border-stone-200 bg-transparent pr-10 pl-14 font-serif text-3xl font-light italic transition-all placeholder:text-stone-200 focus-visible:border-stone-950 focus-visible:ring-0"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
              {keyword && (
                <button
                  onClick={() => setKeyword("")}
                  className="absolute top-1/2 right-0 -translate-y-1/2 text-[11px] font-bold tracking-widest text-stone-400 uppercase hover:text-stone-950"
                >
                  Xóa
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 2. Content Section - Canvas Rộng */}
        <ScrollArea className="h-full flex-1 pb-70">
          <div className="mx-auto max-w-[110rem] px-6 py-16 md:px-12 lg:px-24">
            <div className="grid gap-20 lg:grid-cols-12">
              {/* Sidebar: Craft Keywords (3/12) */}
              <div className="space-y-12 lg:col-span-2">
                <div className="space-y-8">
                  <h5 className="border-b border-stone-200 pb-4 text-[10px] font-bold tracking-[0.25em] text-stone-400 uppercase">
                    Kỹ thuật chế tác
                  </h5>
                  <div className="flex flex-col gap-6">
                    {FEATURED_KEYWORDS.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setKeyword(tag)}
                        className="group flex items-center justify-between text-left font-serif text-base text-stone-600 italic transition-colors hover:text-stone-950"
                      >
                        {tag}
                        <ArrowRight className="size-4 -translate-x-3 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="group relative overflow-hidden rounded-2xl bg-stone-900 p-4 text-white shadow-lg transition-shadow sm:rounded-3xl sm:p-6 sm:shadow-xl lg:p-8">
                  <div className="relative z-10">
                    <Sparkles className="mb-3 size-5 stroke-[1px] text-stone-400 sm:mb-4 sm:size-6 lg:mb-6 lg:size-8" />

                    <h6 className="mb-2 font-serif text-base font-light text-white italic sm:mb-3 sm:text-lg lg:text-xl">
                      Custom Commission
                    </h6>

                    <p className="mb-4 text-xs leading-relaxed tracking-wider text-stone-400 uppercase sm:mb-6 sm:text-sm">
                      Chế tác riêng theo yêu cầu cá nhân.
                    </p>

                    <Button
                      variant="link"
                      className="block h-auto w-fit rounded-none border-b border-white/20 p-0 pb-1 text-xs font-bold tracking-[0.15em] text-white uppercase transition-colors sm:text-sm sm:tracking-[0.2em]"
                    >
                      Liên hệ
                    </Button>
                  </div>

                  <div className="pointer-events-none absolute inset-auto right-4 bottom-4 size-20 rounded-full bg-white/5 blur-2xl transition-opacity group-hover:opacity-80 sm:right-6 sm:bottom-6 sm:size-24 lg:size-28" />
                </div>
              </div>

              {/* Main: Product Results (10/12) */}
              <div className="space-y-12 lg:col-span-10">
                <div className="flex items-baseline justify-between border-b border-stone-200 pb-4">
                  <h5 className="text-[10px] font-bold tracking-[0.25em] text-stone-400 uppercase">
                    {debouncedKeyword
                      ? `Hiển thị ${products.length} kết quả cho "${debouncedKeyword}"`
                      : "Tác phẩm mới cập nhật"}
                  </h5>
                </div>

                {isLoading ? (
                  <div className="grid grid-cols-2 gap-x-10 gap-y-20 md:grid-cols-3 xl:grid-cols-5">
                    {[...Array(10)].map((_, i) => (
                      <div key={i} className="space-y-5">
                        <div className="aspect-[4/5] animate-pulse rounded-sm bg-stone-200" />
                        <div className="h-3 w-2/3 animate-pulse bg-stone-200" />
                      </div>
                    ))}
                  </div>
                ) : products.length > 0 ? (
                  <div className="grid grid-cols-2 gap-x-10 gap-y-20 md:grid-cols-3 xl:grid-cols-5">
                    {products.map((product) => (
                      <div key={product.id} className="animate-in fade-in zoom-in-95 duration-700">
                        <ProductCard
                          showVariantPicker={false}
                          product={product}
                          className="w-full scale-100 border-none bg-transparent p-0 shadow-none transition-all duration-500 ease-out hover:scale-[1.03]"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-48 text-center">
                    <p className="max-w-md font-serif text-2xl leading-relaxed text-stone-400 italic">
                      "Không tìm thấy tác phẩm phù hợp với tìm kiếm của bạn."
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setKeyword("")}
                      className="mt-10 rounded-full border-stone-200 px-10 py-6 text-[11px] font-bold tracking-[0.2em] text-stone-950 uppercase transition-all hover:bg-stone-950 hover:text-white"
                    >
                      Khám phá tất cả
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
