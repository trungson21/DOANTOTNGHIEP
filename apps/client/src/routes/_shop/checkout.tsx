"use client";

import * as React from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { ShoppingBag, ArrowLeft, ShieldCheck, PackageCheck, Truck } from "lucide-react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { QueryBoundary } from "@/components/boundary";
import { CheckoutForm } from "@/components/form/block/checkout-form";

import { createOrderMutationOptions } from "@/lib/tanstack/options/order";
import { createProductVariantDetailByIdsQueryOptions } from "@/lib/tanstack/options/product";
import { useCartStore } from "@/lib/stores/cart";
import { ImageWithFallback } from "@/components/image/image-with-fallback";

export const Route = createFileRoute("/_shop/checkout")({
  component: CheckoutPage
});

function CheckoutPage() {
  const { getSelectedItems, clearSelected } = useCartStore();
  const selectedItems = getSelectedItems();
  const variantIds = React.useMemo(() => selectedItems.map((i) => i.variantId), [selectedItems]);

  const query = useQuery({
    ...createProductVariantDetailByIdsQueryOptions({ ids: variantIds }),
    enabled: variantIds.length > 0
  });

  const navigate = useNavigate();
  const mutation = useMutation({
    ...createOrderMutationOptions(),
    onSuccess: (data) => {
      toast.success("Cảm ơn bạn đã lựa chọn Leart!");
      clearSelected();
      const redirectUrl = data?.result;
      if (redirectUrl) {
        window.location.href = redirectUrl;
      } else {
        navigate({ to: "/", replace: true });
      }
    }
  });

  const subtotal = React.useMemo(() => {
    if (!query.data) return 0;
    return selectedItems.reduce((acc, item) => {
      const detail = query.data.find((d) => d.id === item.variantId);
      return acc + (detail?.price || 0) * item.quantity;
    }, 0);
  }, [selectedItems, query.data]);

  return (
    <div className="flex w-full flex-col bg-[#faf9f6]">
      {/* 1. Page Header theo style Leart */}
      <PageHeader
        title="Hoàn tất đơn hàng"
        subtitle="Hành trình nghệ thuật sắp bắt đầu"
        breadcrumbCurrent="Thanh toán"
        imageSrc="/page-title/checkout-bg.jpg" // Ảnh nền nhẹ nhàng, tông trung tính
        height="h-[40vh]"
      />

      <main className="container mx-auto px-4 py-16 md:py-24">
        <QueryBoundary
          status={variantIds.length > 0 ? query.status : "success"}
          data={query.data}
          error={query.error}
          onRetry={query.refetch}
          emptyFallback={<EmptyCheckoutView />}
        >
          {(details) => (
            <div className="grid gap-16 lg:grid-cols-12">
              {/* 2. Form Section (Left - 7 Cols) */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-7"
              >
                <div className="mb-10 flex items-center gap-4">
                  <Link
                    to="/"
                    className="group flex items-center text-[10px] font-bold tracking-widest text-stone-400 uppercase transition-colors hover:text-black"
                  >
                    <ArrowLeft className="mr-2 size-3 transition-transform group-hover:-translate-x-1" />
                    Quay lại giỏ hàng
                  </Link>
                </div>

                <div className="rounded-[2rem] border border-stone-100 bg-white p-8 shadow-sm md:p-12">
                  <h2 className="mb-10 font-serif text-3xl font-light italic">
                    Thông tin giao hàng
                  </h2>
                  <CheckoutForm
                    details={details}
                    items={selectedItems}
                    subtotal={subtotal}
                    isPending={mutation.isPending}
                    onSubmit={(payload) => mutation.mutate(payload)}
                  />
                </div>
              </motion.div>

              {/* 3. Order Summary Section (Right - 5 Cols) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-5"
              >
                <div className="sticky top-24">
                  <div className="relative overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white p-10 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
                    {/* Decorative Brand Tag */}
                    <div className="absolute top-0 right-10 flex h-12 w-16 items-center justify-center bg-stone-900 text-[10px] font-bold tracking-[0.2em] text-white uppercase">
                      Leart
                    </div>

                    <div className="mb-10 flex items-baseline gap-3">
                      <h3 className="font-serif text-2xl font-light text-stone-800 italic">
                        Kiểm mục
                      </h3>
                      <span className="text-[10px] font-bold tracking-widest text-stone-400 uppercase">
                        Archive
                      </span>
                    </div>

                    {/* List items: Dạng list dọc thanh mảnh */}
                    <div className="mb-12 space-y-8">
                      {selectedItems.map((item, idx) => {
                        const detail = details?.find((d) => d.id === item.variantId);
                        return (
                          <div key={item.variantId} className="group relative flex gap-6">
                            {/* Index Number */}
                            <span className="font-serif text-[10px] text-stone-300 italic">
                              0{idx + 1}
                            </span>

                            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-stone-100 bg-stone-50">
                              <ImageWithFallback
                                src={detail?.image ?? ""}
                                alt={detail?.productName}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            </div>

                            <div className="flex flex-1 flex-col justify-between py-1">
                              <div className="space-y-1">
                                <h4 className="line-clamp-1 font-serif text-base font-light text-stone-800">
                                  {detail?.productName}
                                </h4>
                                <div className="flex items-center gap-2 text-[9px] font-bold tracking-widest text-stone-400 uppercase">
                                  <span>{detail?.options.color}</span>
                                  <span className="size-1 rounded-full bg-stone-200" />
                                  <span>Size {detail?.options.size}</span>
                                </div>
                              </div>

                              <div className="mt-2 flex items-baseline justify-between">
                                <span className="text-[10px] font-medium text-stone-400">
                                  x {item.quantity}
                                </span>
                                <span className="font-serif text-sm font-light text-stone-900">
                                  {(detail?.price || 0).toLocaleString("vi-VN")}₫
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Bill Calculation: Sử dụng nét đứt (dashed) thanh mảnh */}
                    <div className="relative space-y-5">
                      <div className="absolute -top-6 left-0 w-full border-t border-dashed border-stone-200" />

                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold tracking-[0.15em] text-stone-400 uppercase">
                          Tạm tính
                        </span>
                        <span className="font-serif text-lg font-light text-stone-600">
                          {subtotal.toLocaleString("vi-VN")}₫
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold tracking-[0.15em] text-stone-400 uppercase">
                          Vận chuyển
                        </span>
                        <span className="text-[10px] font-bold text-stone-400 italic">
                          Tính tại bước kế
                        </span>
                      </div>

                      <div className="border-t border-stone-100 pt-6">
                        <div className="flex items-baseline justify-between text-stone-900">
                          <div className="flex flex-col">
                            <span className="text-[11px] font-black tracking-[0.2em] uppercase">
                              Tổng cộng
                            </span>
                            <span className="text-[9px] text-stone-400 italic">
                              Bao gồm VAT (nếu có)
                            </span>
                          </div>
                          <span className="text-primary font-serif text-3xl font-light tracking-tight">
                            {subtotal.toLocaleString("vi-VN")}₫
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Trust Badges / Note */}
                  <div className="mt-10 space-y-6 px-4">
                    <div className="grid grid-cols-3 gap-4 border-y border-stone-100 py-6">
                      <div className="flex flex-col items-center gap-2 text-center">
                        <ShieldCheck className="size-5 stroke-[1px] text-stone-400" />
                        <span className="text-[8px] leading-tight font-bold tracking-widest text-stone-500 uppercase">
                          Bảo mật <br /> Thanh toán
                        </span>
                      </div>

                      <div className="flex flex-col items-center gap-2 border-x border-stone-100 text-center">
                        <PackageCheck className="size-5 stroke-[1px] text-stone-400" />
                        <span className="text-[8px] leading-tight font-bold tracking-widest text-stone-500 uppercase">
                          Kiểm định <br /> Tác phẩm
                        </span>
                      </div>

                      <div className="flex flex-col items-center gap-2 text-center">
                        <Truck className="size-5 stroke-[1px] text-stone-400" />
                        <span className="text-[8px] leading-tight font-bold tracking-widest text-stone-500 uppercase">
                          Vận chuyển <br /> An toàn
                        </span>
                      </div>
                    </div>

                    <p className="text-center text-[9px] leading-loose tracking-[0.05em] text-stone-400 uppercase italic">
                      Tác phẩm sẽ được đóng gói theo tiêu chuẩn chuyên dụng <br />
                      đảm bảo tính nguyên bản khi đến tay bạn.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </QueryBoundary>
      </main>
    </div>
  );
}

function EmptyCheckoutView() {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center space-y-6 text-center">
      <div className="flex size-24 items-center justify-center rounded-full border border-stone-100 bg-white shadow-sm">
        <ShoppingBag className="size-10 stroke-[1px] text-stone-200" />
      </div>
      <div className="space-y-2">
        <h3 className="font-serif text-2xl font-light text-stone-800 italic">
          Giỏ hàng của bạn đang trống
        </h3>
        <p className="mx-auto max-w-xs text-sm font-light text-stone-400">
          Có vẻ như bạn chưa chọn tác phẩm nào để mang về không gian của mình.
        </p>
      </div>
      <Button
        asChild
        className="mt-4 h-12 rounded-full px-10 text-[10px] font-bold tracking-[0.2em] uppercase transition-transform hover:scale-105"
      >
        <Link to="/">Khám phá bộ sưu tập</Link>
      </Button>
    </div>
  );
}
