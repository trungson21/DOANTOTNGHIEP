"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { Heart, ShieldCheck, ShoppingCart, Truck, Zap, X } from "lucide-react";
import * as React from "react";
import { useNavigate } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

import { ActionGroup } from "@/components/shop/action-group";
import { InfoFeature } from "@/components/shop/product/info-feature";
import { ImageGallery } from "@/components/image/image-gallery";
import { ProductHeader } from "@/components/shop/product/product-header";
import { VariantPicker } from "@/components/shop/product/variant-picker";
import { QuantityInput } from "@/components/shop/quantity-input";
import { ProductPriceDisplay } from "@/components/shop/product/product-price-display";

import { normalizeImages } from "@/lib/format";
import { createProductDetailsQueryOptions } from "@/lib/tanstack/options/product";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/lib/stores/cart";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  createAddToWishlistMutationOptions,
  createRemoveFromWishlistMutationOptions,
  createWishlistQueryOptions
} from "@/lib/tanstack/options/wishlist";

interface QuickViewDialogProps {
  productId?: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickViewDialog({ productId, open, onOpenChange }: QuickViewDialogProps) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const addToCart = useCartStore((s) => s.addToCart);

  const { data: product, isLoading } = useQuery({
    ...createProductDetailsQueryOptions({ id: productId || "" }),
    enabled: !!productId && open
  });

  const { data: wishlist } = useQuery(createWishlistQueryOptions());
  const addToWishList = useMutation({ ...createAddToWishlistMutationOptions() });
  const removeFromWishList = useMutation({ ...createRemoveFromWishlistMutationOptions() });

  const [selectedOptions, setSelectedOptions] = React.useState<Record<string, string>>({});
  const [quantity, setQuantity] = React.useState(1);

  React.useEffect(() => {
    if (product) {
      const initial: Record<string, string> = {};
      product.attributes.forEach((attr) => {
        initial[attr.fieldName] = attr.options[0]?.value || "";
      });
      setSelectedOptions(initial);
      setQuantity(1);
    }
  }, [product]);

  const activeVariant = React.useMemo(() => {
    if (!product) return null;
    return product.variants.find((v) =>
      Object.entries(selectedOptions).every(([key, value]) => v.options[key] === value)
    );
  }, [selectedOptions, product]);

  const isFavorited = wishlist?.some((item) => item.productId === productId) ?? false;
  const isOutOfStock = !product?.variants?.length || product.variants.every((v) => v.stock <= 0);
  const isVariantOutOfStock = (activeVariant?.stock ?? 0) <= 0;
  const canBuy = !isOutOfStock && !isVariantOutOfStock && !!activeVariant;

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product?.id) return;
    isFavorited
      ? removeFromWishList.mutate({ productId: product.id })
      : addToWishList.mutate({ productId: product.id });
  };

  const images = Array.from(
    [product?.thumbnail, ...normalizeImages(product?.image)].filter(
      (img): img is string => typeof img === "string" && img.length > 0
    )
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-background max-w-[95vw] overflow-hidden border-none p-0 shadow-lg sm:max-w-4xl md:rounded-[2rem] lg:max-w-5xl">
        <DialogTitle className="sr-only">{product?.name || "Product Quick View"}</DialogTitle>

        {isLoading || !product ? (
          <QuickViewSkeleton />
        ) : (
          <div className="flex h-[90vh] flex-col md:h-[600px] md:flex-row lg:h-[700px]">
            {/* Left: Image Section */}
            <div className="bg-secondary/10 relative h-[40%] w-full shrink-0 md:h-full md:w-[45%] lg:w-[50%]">
              <ImageGallery
                layout={!isMobile ? "editorial" : "responsive"}
                images={images}
                scrollbarPosition="right"
                className="h-full w-full"
              />
            </div>

            {/* Right: Content Section */}
            <div className="flex flex-1 flex-col overflow-hidden">
              <ScrollArea className="h-full">
                <div className="flex flex-col p-8 sm:p-10 lg:p-12">
                  <div className="space-y-10">
                    <div className="space-y-4">
                      <ProductHeader
                        brand="LEART"
                        name={product.name}
                        rating={product.avgRating ?? 0}
                        reviewCount={36}
                        status={isOutOfStock ? "outOfStock" : "inStock"}
                      />
                      <ProductPriceDisplay
                        currentPrice={activeVariant?.price ?? 0}
                        originalPrice={activeVariant?.originalPrice}
                      />
                      <p className="text-muted-foreground/90 text-sm leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <Separator className="opacity-50" />

                    <div className="space-y-8">
                      {product.attributes.map((attr) => {
                        return (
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
                        );
                      })}

                      <div className="space-y-4">
                        <QuantityInput
                          value={quantity}
                          onQuantityChange={setQuantity}
                          maxStock={activeVariant?.stock ?? 0}
                          roundness="lg"
                        />
                      </div>
                    </div>

                    <div className="space-y-5 pt-4">
                      <ActionGroup layout="split">
                        <Button
                          size="lg"
                          onClick={() => {
                            if (canBuy) {
                              addToCart(
                                activeVariant.productId,
                                activeVariant.id,
                                quantity,
                                activeVariant.stock
                              );
                              onOpenChange(false);
                            }
                          }}
                          disabled={!canBuy}
                          className="h-14 w-full rounded-2xl text-[10px] font-bold tracking-[0.2em] uppercase transition-all active:scale-95"
                        >
                          <ShoppingCart className="mr-2 size-4" />
                          Thêm vào giỏ
                        </Button>

                        <Button
                          size="lg"
                          variant="outline"
                          onClick={() => {
                            if (canBuy) {
                              addToCart(
                                activeVariant.productId,
                                activeVariant.id,
                                1,
                                activeVariant.stock
                              );
                              navigate({ to: "/checkout" });
                              onOpenChange(false);
                            }
                          }}
                          disabled={!canBuy}
                          className="h-14 w-full rounded-2xl text-[10px] font-bold tracking-[0.2em] uppercase transition-all active:scale-95"
                        >
                          <Zap className="fill-primary text-primary mr-2 size-4" />
                          Mua ngay
                        </Button>
                      </ActionGroup>

                      <Button
                        onClick={handleToggleWishlist}
                        variant="ghost"
                        className={cn(
                          "h-10 w-full rounded-xl text-[9px] font-bold tracking-widest uppercase",
                          isFavorited
                            ? "bg-rose-50 text-rose-500 hover:bg-rose-100"
                            : "text-muted-foreground"
                        )}
                      >
                        <Heart className={cn("mr-2 size-3.5", isFavorited && "fill-current")} />
                        {isFavorited ? "Đã yêu thích" : "Lưu vào yêu thích"}
                      </Button>
                    </div>

                    <Separator className="opacity-50" />

                    <div className="flex justify-between gap-4 pt-4">
                      <InfoFeature
                        icon={ShieldCheck}
                        theme="emerald"
                        title="Bảo mật"
                        subtitle="Thanh toán an toàn"
                      />
                      <InfoFeature
                        icon={Truck}
                        theme="blue"
                        title="Vận chuyển"
                        subtitle="Toàn quốc"
                      />
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function QuickViewSkeleton() {
  return (
    <div className="flex h-[600px] animate-pulse flex-col md:flex-row">
      <div className="bg-secondary/20 h-1/2 w-full rounded-tl-[2rem] rounded-bl-[2rem] md:h-full md:w-[45%]" />
      <div className="flex flex-1 flex-col space-y-8 p-12">
        <div className="bg-secondary/20 h-4 w-20 rounded-lg" />
        <div className="bg-secondary/20 h-8 w-3/4 rounded-lg" />
        <div className="space-y-6 pt-10">
          <div className="bg-secondary/10 h-20 w-full rounded-2xl" />
          <div className="bg-secondary/10 h-20 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
