"use client";

import * as React from "react";
import { useAtom } from "jotai";
import { ShoppingBag, X, ArrowRight, Check, AlertCircle, Minus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useQuery } from "@tanstack/react-query";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

import { cartOpenAtom } from "@/lib/atom/cart";
import { useCartStore } from "@/lib/stores/cart";
import { Price } from "@/components/shop/product/price";
import { ImageWithFallback } from "@/components/image/image-with-fallback";
import { createProductVariantDetailByIdsQueryOptions } from "@/lib/tanstack/options/product";
import { QueryBoundary } from "@/components/boundary";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";

export function CartSheet() {
  const [open, setOpen] = useAtom(cartOpenAtom);
  const navigate = useNavigate();
  const {
    items,
    removeFromCart,
    updateQuantity,
    getTotalItems,
    updateSelect,
    getSelectedTotalItems
  } = useCartStore();

  const variantIds = React.useMemo(() => items.map((i) => i.variantId), [items]);

  const query = useQuery({
    ...createProductVariantDetailByIdsQueryOptions({ ids: variantIds }),
    enabled: !!open && variantIds.length > 0
  });

  const cartDetails = React.useMemo(() => {
    if (!query.data) return [];
    return items.map((item) => {
      const detail = query.data?.find((d) => d.id === item.variantId);
      return { ...item, detail };
    });
  }, [items, query.data]);

  const subtotal = React.useMemo(() => {
    return cartDetails.reduce((acc, item) => {
      if (!item.selected) return acc;
      return acc + (item.detail?.price || 0) * item.quantity;
    }, 0);
  }, [cartDetails]);

  const isEmpty = items.length === 0;
  const selectedCount = getSelectedTotalItems();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col border-l-0 bg-[#faf9f6] p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-stone-100 bg-white px-8 py-8">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <p className="text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">
                Your Gallery
              </p>
              <SheetTitle className="font-serif text-3xl font-light">Giỏ hàng</SheetTitle>
            </div>
            <span className="font-serif text-lg text-stone-300 italic">({getTotalItems()})</span>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-hidden">
          <QueryBoundary
            className="h-full"
            data={cartDetails}
            status={isEmpty ? "success" : query.status}
            error={query.error}
            onRetry={query.refetch}
            loadingFallback={<CartLoadingSkeleton />}
            emptyFallback={<EmptyCartView onClose={() => setOpen(false)} />}
          >
            {(mergedItems) => (
              <ScrollArea className="h-full flex-1">
                <div className="space-y-10 px-8 py-10">
                  <AnimatePresence initial={false} mode="popLayout">
                    {mergedItems.map((item, idx) => (
                      <CartItem
                        key={`${item.productId}-${item.variantId}`}
                        index={idx}
                        item={item}
                        onRemove={() => removeFromCart(item.productId, item.variantId)}
                        onUpdateQty={(qty: number) =>
                          updateQuantity(item.productId, item.variantId, qty)
                        }
                        onUpdateSelect={(value: boolean) =>
                          updateSelect(item.productId, item.variantId, value)
                        }
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </ScrollArea>
            )}
          </QueryBoundary>
        </div>

        {!isEmpty && (
          <div className="border-t border-stone-100 bg-white bg-white/80 px-8 py-8 backdrop-blur-md">
            <div className="space-y-6">
              <div className="flex items-end justify-between">
                <span className="text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">
                  Tạm tính {selectedCount > 0 && `(${selectedCount})`}
                </span>
                <Price
                  value={query.isLoading ? 0 : subtotal}
                  className={cn(
                    "text-primary font-serif text-2xl font-light",
                    query.isLoading && "opacity-50"
                  )}
                />
              </div>

              <div className="space-y-3">
                <Button
                  onClick={() => {
                    navigate({ to: "/checkout" });
                    setOpen(false);
                  }}
                  disabled={selectedCount === 0}
                  className="bg-primary h-14 w-full rounded-full text-[10px] font-bold tracking-[0.3em] text-white uppercase transition-all hover:scale-[1.02]"
                >
                  Tiến hành thanh toán <ArrowRight className="ml-2 size-3" />
                </Button>
                <Button
                  variant="ghost"
                  className="hover:text-primary w-full text-[9px] font-bold tracking-[0.2em] text-stone-400 uppercase hover:bg-transparent"
                  onClick={() => setOpen(false)}
                >
                  Tiếp tục tìm kiếm
                </Button>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function CartItem({ item, onRemove, onUpdateQty, onUpdateSelect, index }: any) {
  const { detail, quantity, selected } = item;
  const isOutOfStock = detail ? quantity > detail.stock : false;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={cn("group relative flex gap-6", (!selected || isOutOfStock) && "opacity-60")}
    >
      {/* Index Decoration */}
      <span className="absolute top-0 -left-6 font-serif text-xs text-stone-200 italic">
        0{index + 1}
      </span>

      {/* Product Image with Minimal Checkbox */}
      <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-stone-100 bg-stone-50">
        <ImageWithFallback
          src={detail?.image}
          alt={detail?.productName}
          className="size-full object-cover"
        />
        <button
          onClick={() => !isOutOfStock && onUpdateSelect(!selected)}
          className={cn(
            "absolute top-2 left-2 flex size-5 items-center justify-center rounded-full border transition-all",
            selected ? "bg-primary border-primary" : "border-stone-200 bg-white/80"
          )}
        >
          {selected && <Check className="size-3 stroke-[3px] text-white" />}
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between py-1">
        <div className="space-y-1">
          <div className="flex items-start justify-between">
            <h4 className="line-clamp-1 pr-4 font-serif text-base font-light">
              {detail?.productName}
            </h4>
            <button
              onClick={onRemove}
              className="text-stone-300 transition-colors hover:text-red-400"
            >
              <X className="size-4" />
            </button>
          </div>

          <p className="text-[10px] font-light tracking-wider text-stone-400 italic">
            {detail?.options.color} / Size {detail?.options.size}
          </p>

          {isOutOfStock && (
            <span className="flex items-center gap-1 text-[9px] font-bold tracking-tighter text-red-400 uppercase">
              <AlertCircle className="size-3" /> Chỉ còn {detail?.stock}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          {/* Custom Minimal Quantity Toggle */}
          <div className="flex items-center gap-3 rounded-full border border-stone-200 px-2 py-1">
            <button
              onClick={() => onUpdateQty(quantity - 1)}
              disabled={quantity <= 1}
              className="hover:text-primary text-stone-400"
            >
              <Minus className="size-3" />
            </button>
            <span className="w-4 text-center text-xs font-medium">{quantity}</span>
            <button
              onClick={() => onUpdateQty(quantity + 1)}
              className="hover:text-primary text-stone-400"
            >
              <Plus className="size-3" />
            </button>
          </div>
          <Price value={(detail?.price || 0) * quantity} className="font-serif text-sm" />
        </div>
      </div>
    </motion.div>
  );
}

function EmptyCartView({ onClose }: any) {
  return (
    <div className="flex h-full flex-col items-center justify-center space-y-6 px-12 text-center">
      <div className="flex size-20 items-center justify-center rounded-full border border-stone-100 bg-stone-50">
        <ShoppingBag className="size-8 stroke-[1px] text-stone-200" />
      </div>
      <div className="space-y-2">
        <h3 className="font-serif text-xl font-light italic">Không gian trống</h3>
        <p className="text-[11px] leading-relaxed font-light text-stone-400">
          Giỏ hàng của bạn đang chờ đợi những tác phẩm nghệ thuật đầu tiên.
        </p>
      </div>
      <Button
        variant="outline"
        onClick={onClose}
        className="rounded-full border-stone-200 px-8 text-[9px] font-bold tracking-[0.2em] uppercase"
      >
        Bắt đầu khám phá
      </Button>
    </div>
  );
}

function CartLoadingSkeleton() {
  return (
    <div className="space-y-10 px-8 py-10">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex gap-6">
          <Skeleton className="size-24 rounded-2xl bg-stone-100" />
          <div className="flex-1 space-y-4 py-2">
            <Skeleton className="h-4 w-2/3 bg-stone-100" />
            <Skeleton className="h-3 w-1/3 bg-stone-50" />
            <div className="flex justify-between pt-4">
              <Skeleton className="h-8 w-20 rounded-full bg-stone-50" />
              <Skeleton className="h-6 w-16 bg-stone-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
