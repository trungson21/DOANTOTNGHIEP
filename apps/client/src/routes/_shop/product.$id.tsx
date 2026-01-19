"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { Box, Heart, Loader2, Share2, ShoppingCart, Truck } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import { QueryBoundary } from "@/components/boundary";
import { ImageGallery } from "@/components/image/image-gallery";
import { InfoFeature } from "@/components/shop/product/info-feature";
import { ProductPriceDisplay } from "@/components/shop/product/product-price-display";
import { VariantPicker } from "@/components/shop/product/variant-picker";
import { QuantityInput } from "@/components/shop/quantity-input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMediaQuery } from "@/hooks/use-media-query";

import { useInfiniteQuery } from "@tanstack/react-query";
import { Layers, ShieldCheck, Star } from "lucide-react";
import { useInView } from "react-intersection-observer";

import { Progress } from "@/components/ui/progress";
import { createInfiniteProductReviewsQueryOptions } from "@/lib/tanstack/options/review";
import type { ProductDetailsDTO } from "@/lib/types/product";
import { cn } from "@/lib/utils";

import { normalizeImages } from "@/lib/format";
import { useCartStore } from "@/lib/stores/cart";
import { createProductDetailsQueryOptions } from "@/lib/tanstack/options/product";
import {
  createAddToWishlistMutationOptions,
  createRemoveFromWishlistMutationOptions,
  createWishlistQueryOptions
} from "@/lib/tanstack/options/wishlist";

export const Route = createFileRoute("/_shop/product/$id")({
  component: ProductDetailsPage
});

function ProductDetailsPage() {
  const { id } = Route.useParams();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const navigate = useNavigate();

  const { data: product, status } = useQuery(createProductDetailsQueryOptions({ id }));
  const { data: wishlist } = useQuery(createWishlistQueryOptions());

  const [selectedOptions, setSelectedOptions] = React.useState<Record<string, string>>({});
  const [quantity, setQuantity] = React.useState(1);
  const addToCart = useCartStore((s) => s.addToCart);

  const isFavorited = wishlist?.some((item) => item.productId === product?.id) ?? false;
  const addToWishList = useMutation({ ...createAddToWishlistMutationOptions() });
  const removeFromWishList = useMutation({ ...createRemoveFromWishlistMutationOptions() });

  const handleToggleWishlist = () => {
    if (!product || addToWishList.isPending || removeFromWishList.isPending) return;
    if (isFavorited) removeFromWishList.mutate({ productId: product.id });
    else addToWishList.mutate({ productId: product.id });
  };

  React.useEffect(() => {
    if (product) {
      const initial: Record<string, string> = {};
      product.attributes.forEach((attr) => {
        initial[attr.fieldName] = attr.options[0]?.value || "";
      });
      setSelectedOptions(initial);
    }
  }, [product]);

  const activeVariant = product?.variants.find((v) =>
    Object.entries(selectedOptions).every(([key, value]) => v.options[key] === value)
  );

  const images = [product?.thumbnail, ...normalizeImages(product?.image)].filter(
    Boolean
  ) as string[];
  const canBuy = activeVariant && activeVariant.stock > 0;
  const isOutOfStock = !product?.variants || product.variants.every((v) => v.stock <= 0);

  return (
    <main className="min-h-screen bg-white">
      <QueryBoundary data={product} status={status} loadingFallback={<ProductDetailsSkeleton />}>
        {(product) => (
          <div className="flex flex-col">
            {/* HERO SECTION: Mở rộng tối đa layout */}
            <div className="w-full px-6 py-10 md:px-12 lg:px-20 lg:py-16">
              <div className="grid grid-cols-1 gap-16 xl:grid-cols-12 xl:gap-24">
                {/* TRÁI: Gallery ảnh lớn */}
                <div className="xl:col-span-7">
                  <div className="sticky top-28">
                    <ImageGallery
                      images={images}
                      layout={isMobile ? "carousel" : "featured"}
                      aspectRatio={4 / 5}
                      className="bg-stone-50"
                    />
                  </div>
                </div>

                {/* PHẢI: Thông tin sản phẩm */}
                <div className="xl:col-span-5">
                  <div className="flex flex-col">
                    <div className="space-y-8">
                      {/* Tiêu đề & Giá */}
                      <div className="space-y-4">
                        <nav className="flex gap-2 text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">
                          <span>Handmade</span>
                          <span>/</span>
                          <span>{product.categoryName || "Collection"}</span>
                        </nav>
                        <h1 className="font-serif text-4xl font-light tracking-tight text-stone-900 md:text-5xl lg:text-6xl">
                          {product.name}
                        </h1>
                        <div className="flex items-center gap-6 pt-2">
                          <ProductPriceDisplay
                            currentPrice={activeVariant?.price ?? 0}
                            originalPrice={activeVariant?.originalPrice ?? 0}
                            className="font-serif text-3xl font-light text-stone-900"
                          />
                          <Separator orientation="vertical" className="h-4 bg-stone-200" />
                          <span
                            className={cn(
                              "text-[10px] font-bold tracking-widest uppercase",
                              isOutOfStock ? "text-red-400" : "text-stone-500"
                            )}
                          >
                            {isOutOfStock ? "Hết hàng" : "Độc bản có sẵn"}
                          </span>
                        </div>
                      </div>

                      <Separator className="bg-stone-100" />

                      {/* Tùy chọn sản phẩm */}
                      <div className="space-y-12">
                        {product.attributes.map((attr) => (
                          <VariantPicker
                            key={attr.id}
                            label={attr.name}
                            variant={"button"}
                            value={selectedOptions[attr.fieldName]}
                            options={attr.options}
                            onChange={(val) =>
                              setSelectedOptions((p) => ({ ...p, [attr.fieldName]: val }))
                            }
                          />
                        ))}

                        <div className="space-y-4">
                          <span className="text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">
                            Số lượng
                          </span>
                          <QuantityInput
                            value={quantity}
                            onQuantityChange={setQuantity}
                            maxStock={activeVariant?.stock ?? 0}
                            className="h-16 w-40 border-stone-200"
                          />
                        </div>
                      </div>

                      {/* Nhóm nút bấm chính - Không dùng Motion */}
                      <div className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-2">
                        <Button
                          size="lg"
                          onClick={() => {
                            if (!canBuy || !activeVariant) return;
                            addToCart(
                              activeVariant.productId,
                              activeVariant.id,
                              quantity,
                              activeVariant.stock
                            );
                            toast.success("Đã thêm vào giỏ hàng");
                          }}
                          disabled={!canBuy}
                          className="h-16 rounded-none bg-stone-950 text-[11px] font-bold tracking-[0.2em] uppercase transition-all hover:bg-stone-800 disabled:bg-stone-100"
                        >
                          <ShoppingCart className="mr-3 size-4 stroke-[1.5px]" />
                          Thêm vào giỏ
                        </Button>
                        <Button
                          size="lg"
                          variant="outline"
                          onClick={() => {
                            if (!canBuy || !activeVariant) return;
                            addToCart(
                              activeVariant.productId,
                              activeVariant.id,
                              1,
                              activeVariant.stock
                            );
                            navigate({ to: "/checkout" });
                          }}
                          disabled={!canBuy}
                          className="h-16 rounded-none border-stone-950 text-[11px] font-bold tracking-[0.2em] text-stone-950 uppercase transition-all hover:bg-stone-950 hover:text-white"
                        >
                          Mua ngay
                        </Button>
                      </div>

                      {/* Phụ trợ */}
                      <div className="flex items-center justify-between pt-4">
                        <Button
                          onClick={handleToggleWishlist}
                          variant="ghost"
                          className={cn(
                            "h-auto p-0 text-[10px] font-bold tracking-widest uppercase hover:bg-transparent",
                            isFavorited ? "text-red-500" : "text-stone-400 hover:text-stone-950"
                          )}
                        >
                          <Heart
                            className={cn(
                              "mr-2 size-4 transition-colors",
                              isFavorited && "fill-current"
                            )}
                          />
                          {isFavorited ? "Đã lưu yêu thích" : "Thêm vào yêu thích"}
                        </Button>
                        <button className="flex items-center text-[10px] font-bold tracking-widest text-stone-400 uppercase hover:text-stone-950">
                          <Share2 className="mr-2 size-4" /> Chia sẻ sản phẩm
                        </button>
                      </div>

                      {/* Cam kết shop */}
                      <div className="grid gap-6 border-t border-stone-100 pt-10">
                        <InfoFeature
                          icon={Truck}
                          title="Vận chuyển toàn quốc"
                          subtitle="Đóng gói thủ công bảo mật"
                          theme="neutral"
                        />
                        <InfoFeature
                          icon={Box}
                          title="Quà tặng đặc biệt"
                          subtitle="Mỗi đơn hàng bao gồm thiệp viết tay"
                          theme="neutral"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PHẦN DƯỚI: Stories & Reviews */}
            <div className="mt-20 border-t border-stone-100">
              <CombinedProductInfo product={product} avgRating={product.avgRating ?? 0} />
            </div>
          </div>
        )}
      </QueryBoundary>
    </main>
  );
}

function ProductDetailsSkeleton() {
  return (
    <div className="flex h-screen items-center justify-center bg-white">
      <div className="space-y-4 text-center">
        <Loader2 className="mx-auto size-8 animate-spin text-stone-200" />
        <p className="font-serif text-stone-400 italic">Đang tải chi tiết tác phẩm...</p>
      </div>
    </div>
  );
}

// --- Components nội bộ ---
const RatingStars = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <Star
        key={s}
        className={cn("size-2.5", s <= rating ? "fill-stone-900 text-stone-900" : "text-stone-200")}
      />
    ))}
  </div>
);

export function CombinedProductInfo({
  product,
  avgRating = 0
}: {
  product: ProductDetailsDTO;
  avgRating?: number;
}) {
  const { ref, inView } = useInView();
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery(
    createInfiniteProductReviewsQueryOptions({
      opts: { productId: product.id, paging: { limit: 5 } }
    })
  );

  React.useEffect(() => {
    if (inView && hasNextPage) fetchNextPage();
  }, [inView, hasNextPage, fetchNextPage]);

  const allReviews = data?.pages.flatMap((page) => page.items) ?? [];
  const totalCount = data?.pages[0]?.total ?? 0;

  return (
    <section className="border-t border-stone-100 bg-stone-50 py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-20">
        <Tabs defaultValue="story" className="w-full">
          {/* NAVIGATION TABS - Stick on top if needed */}
          <div className="mb-16 flex flex-col justify-between gap-8 border-b border-stone-200 pb-0 lg:flex-row lg:items-center">
            <TabsList className="h-auto gap-10 bg-transparent p-0">
              {["story", "technical", "reviews"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="rounded-none border-none bg-transparent px-0 pb-6 text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase shadow-none transition-all data-[state=active]:border-b-2 data-[state=active]:border-stone-950 data-[state=active]:text-stone-950"
                >
                  {tab === "story"
                    ? "Câu chuyện"
                    : tab === "technical"
                      ? "Thông số kỹ thuật"
                      : `Đánh giá (${totalCount})`}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* TAB 1: STORY & VISION */}
          <TabsContent value="story" className="mt-0 focus-visible:outline-none">
            <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="mb-6 block text-[10px] font-bold tracking-[0.5em] text-stone-400 uppercase">
                  The Craftsmanship
                </span>
                <p className="font-serif text-2xl leading-[1.4] font-light text-stone-800 italic lg:text-4xl">
                  "{product.description}"
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:col-span-5">
                <div className="border border-stone-100 bg-white p-8 shadow-sm">
                  <Layers className="mb-4 size-5 text-stone-900" />
                  <h4 className="mb-2 text-[11px] font-bold tracking-widest uppercase">
                    Độc bản nghệ thuật
                  </h4>
                  <p className="text-xs leading-relaxed font-light text-stone-500">
                    Mọi chi tiết được xử lý thủ công, đảm bảo không có hai sản phẩm nào hoàn toàn
                    giống hệt nhau.
                  </p>
                </div>
                <div className="border border-stone-100 bg-white p-8 shadow-sm">
                  <ShieldCheck className="mb-4 size-5 text-stone-900" />
                  <h4 className="mb-2 text-[11px] font-bold tracking-widest uppercase">
                    Bảo chứng Oaklyn
                  </h4>
                  <p className="text-xs leading-relaxed font-light text-stone-500">
                    Sản phẩm đi kèm thẻ chứng nhận nghệ nhân và mã series riêng biệt của bộ sưu tập.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* TAB 2: TECHNICAL DETAILS */}
          <TabsContent value="technical" className="mt-0 focus-visible:outline-none">
            <div className="grid grid-cols-1 gap-1 bg-stone-200 px-0 md:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "Vật liệu bề mặt", value: "Da Vachetta thượng hạng" },
                { label: "Phụ kiện", value: "Đồng nguyên khối đánh bóng" },
                { label: "Kích thước", value: "25 x 18 x 12 cm" },
                { label: "Trọng lượng", value: "0.95 kg" },
                { label: "Kỹ thuật khâu", value: "Saddle Stitch thủ công" },
                { label: "Nguồn gốc", value: "Made in Vietnam" }
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex min-h-[160px] flex-col justify-between bg-stone-50 p-10"
                >
                  <span className="text-[9px] font-bold tracking-[0.2em] text-stone-400 uppercase">
                    {item.label}
                  </span>
                  <span className="text-lg font-light text-stone-900">{item.value}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* TAB 3: SOCIAL PROOF (REVIEWS) */}
          <TabsContent value="reviews" className="mt-0 focus-visible:outline-none">
            <div className="grid grid-cols-1 gap-20 lg:grid-cols-12">
              {/* Summary Side */}
              <div className="space-y-8 lg:col-span-4">
                <div className="flex items-baseline gap-4">
                  <span className="text-7xl font-light tracking-tighter">
                    {avgRating.toFixed(1)}
                  </span>
                  <div className="space-y-1">
                    <RatingStars rating={Math.round(avgRating)} />
                    <span className="block text-[10px] font-bold tracking-widest text-stone-400 uppercase">
                      {totalCount} Khách hàng hài lòng
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div key={star} className="flex items-center gap-4">
                      <span className="w-2 text-[9px] font-bold">{star}</span>
                      <Progress
                        value={star === 5 ? 85 : 5}
                        className="h-[1px] bg-stone-200 [&>div]:bg-stone-900"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* List Side */}
              <div className="space-y-12 lg:col-span-8">
                <AnimatePresence mode="popLayout">
                  {allReviews.map((review, i) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-stone-200 pb-10 last:border-0"
                    >
                      <div className="mb-4 flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex size-8 items-center justify-center rounded-full bg-stone-200 text-[10px] font-bold uppercase">
                            {review.userId.toString().slice(0, 1)}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold tracking-tight uppercase">
                              Khách hàng #{review.userId}
                            </span>
                            <span className="text-[8px] text-stone-400 uppercase">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <RatingStars rating={review.rating} />
                      </div>
                      <p className="pl-11 text-sm leading-relaxed font-light text-stone-600">
                        {review.comment || "Sản phẩm tuyệt vời ngoài mong đợi."}
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Infinite Scroll trigger */}
                <div ref={ref} className="pt-6 text-center">
                  {isFetchingNextPage ? (
                    <div className="animate-pulse text-[9px] font-bold tracking-widest text-stone-400 uppercase">
                      Đang tải thêm...
                    </div>
                  ) : (
                    hasNextPage && (
                      <button
                        onClick={() => fetchNextPage()}
                        className="border-b border-stone-950 pb-1 text-[10px] font-bold tracking-[0.2em] uppercase"
                      >
                        Xem thêm đánh giá
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
