"use client";

import * as React from "react";
import { RotateCcw, Check, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { formatVnd } from "@/lib/format";

interface ProductFilterSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  minRating: number;
  onMinRatingChange: (rating: number) => void;
  onReset: () => void;
}

export function ProductFilterSheet({
  open,
  onOpenChange,
  priceRange,
  onPriceRangeChange,
  minRating,
  onMinRatingChange,
  onReset
}: ProductFilterSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="bg-background flex h-full w-full flex-col border-none p-0 shadow-2xl sm:max-w-md"
      >
        {/* Header với thiết kế tối giản */}
        <SheetHeader className="relative shrink-0 px-8 pt-10 pb-6 text-left">
          <div className="space-y-1">
            <SheetTitle className="text-foreground font-serif text-3xl font-light tracking-tight">
              Bộ lọc nâng cao
            </SheetTitle>
            <p className="text-muted-foreground text-[10px] tracking-[0.3em] uppercase">
              Tối ưu hóa tìm kiếm của bạn
            </p>
          </div>
          <SheetClose className="ring-offset-background absolute top-10 right-8 rounded-full opacity-70 transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none">
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </SheetClose>
        </SheetHeader>

        <ScrollArea className="flex-1">
          <div className="space-y-12 px-8 py-6">
            {/* PHẦN LỌC GIÁ: Hiển thị dạng Range rõ ràng */}
            <section className="space-y-6">
              <div className="flex items-end justify-between">
                <div className="space-y-1">
                  <h4 className="text-[11px] font-bold tracking-widest uppercase">Khoảng giá</h4>
                  <p className="text-muted-foreground text-xs italic">
                    VND {formatVnd(priceRange[0])} — {formatVnd(priceRange[1])}
                  </p>
                </div>
              </div>

              <div className="px-2 pt-4">
                <Slider
                  min={0}
                  max={50000000}
                  step={500000}
                  value={priceRange}
                  onValueChange={(val) => onPriceRangeChange(val as [number, number])}
                  className="[&_[role=slider]]:border-primary [&_[role=slider]]:bg-background [&_[role=slider]]:h-5 [&_[role=slider]]:w-5 [&_[role=slider]]:border-2"
                />
              </div>

              {/* Quick Select Price Chips */}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Dưới 5tr", value: [0, 5000000] },
                  { label: "5tr - 15tr", value: [5000000, 15000000] },
                  { label: "Trên 20tr", value: [20000000, 50000000] }
                ].map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => onPriceRangeChange(chip.value as [number, number])}
                    className="rounded-full border border-neutral-100 bg-neutral-50 px-4 py-1.5 text-[10px] font-medium transition-colors hover:bg-neutral-100"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </section>

            <Separator className="bg-neutral-100/60" />

            {/* PHẦN ĐÁNH GIÁ: Thiết kế dạng Chip thay vì list dọc */}
            <section className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-[11px] font-bold tracking-widest uppercase">
                  Xếp hạng tác phẩm
                </h4>
                <p className="text-muted-foreground text-xs italic">
                  Lọc theo đánh giá của cộng đồng
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[5, 4, 3, 2].map((star) => (
                  <button
                    key={star}
                    onClick={() => onMinRatingChange(star)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl border py-3 transition-all",
                      minRating === star
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-neutral-100 hover:border-neutral-300"
                    )}
                  >
                    <div className="flex gap-0.5">
                      <Star
                        className={cn(
                          "size-3",
                          minRating === star ? "fill-primary" : "fill-neutral-300 text-neutral-300"
                        )}
                      />
                    </div>
                    <span className="text-[10px] font-bold tracking-tighter uppercase">
                      {star}+ Sao
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* MOCKUP: Các bộ lọc mở rộng (Chỉ UI) */}
            <section className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-[11px] font-bold tracking-widest text-neutral-300 uppercase">
                  Trạng thái
                </h4>
              </div>
              <div className="flex gap-3 opacity-40">
                {["Sẵn có", "Đặt trước", "Hết hàng"].map((s) => (
                  <div
                    key={s}
                    className="border-b border-dotted border-neutral-300 pb-1 text-[10px] font-medium uppercase"
                  >
                    {s}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </ScrollArea>

        {/* Footer: Cố định với hiệu ứng Layer */}
        <SheetFooter className="mt-auto border-t bg-neutral-50/50 p-8 backdrop-blur-md">
          <div className="flex w-full flex-col gap-3">
            <Button
              className="shadow-primary/10 h-14 w-full rounded-2xl text-[11px] font-bold tracking-[0.2em] uppercase shadow-lg transition-all active:scale-[0.98]"
              onClick={() => onOpenChange(false)}
            >
              Áp dụng bộ lọc
            </Button>

            <Button
              variant="ghost"
              className="group text-muted-foreground hover:text-foreground h-12 w-full text-[10px] font-bold tracking-widest uppercase"
              onClick={onReset}
            >
              <RotateCcw className="mr-2 size-3 transition-transform group-hover:-rotate-180" />
              Thiết lập lại
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
