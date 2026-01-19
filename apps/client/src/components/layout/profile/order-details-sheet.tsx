"use client";

import * as React from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Receipt, Package, Truck, CreditCard, XCircle, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { orderByIdQueryOptions, updateOrderMutationOptions } from "@/lib/tanstack/options/order";
import { QueryBoundary } from "@/components/boundary";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatVnd } from "@/lib/format";
import { ImageWithFallback } from "@/components/image/image-with-fallback";
import { ReviewSheet } from "@/components/layout/review/review-sheet";

export function OrderDetailSheet({ orderId, open, onOpenChange }: any) {
  const [showReview, setShowReview] = React.useState(false);

  const {
    data: order,
    status,
    error,
    refetch
  } = useQuery({
    ...orderByIdQueryOptions(orderId ?? 0),
    enabled: open && !!orderId
  });

  const updateStatusMutation = useMutation({ ...updateOrderMutationOptions() });

  const handleReviewComplete = () => {
    updateStatusMutation.mutate({
      id: orderId,
      status: "COMPLETED",
      paymentStatus: order?.paymentStatus
    } as any);
    setShowReview(false);
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="right"
          className="flex h-screen w-full flex-col border-l-0 p-0 sm:max-w-md"
        >
          <SheetHeader className="p-8 pb-4">
            <div className="text-primary/40 text-[10px] font-bold tracking-[0.3em] uppercase">
              Order Details
            </div>
            <SheetTitle className="font-serif text-3xl font-light">#{order?.code}</SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-8 pb-24">
            <QueryBoundary data={order} status={status} error={error} onRetry={() => refetch()}>
              {(data) => (
                <div className="space-y-10">
                  {/* Status Minimalist */}
                  <section className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-stone-100 bg-stone-100">
                    <div className="bg-white p-4">
                      <p className="text-[9px] font-bold tracking-widest text-stone-400 uppercase">
                        Trạng thái
                      </p>
                      <p className="text-primary mt-1 text-xs font-bold">{data.status}</p>
                    </div>
                    <div className="bg-white p-4">
                      <p className="text-[9px] font-bold tracking-widest text-stone-400 uppercase">
                        Thanh toán
                      </p>
                      <p
                        className={cn(
                          "mt-1 text-xs font-bold",
                          data.paymentStatus === "PAID" ? "text-emerald-600" : "text-amber-600"
                        )}
                      >
                        {data.paymentStatus}
                      </p>
                    </div>
                  </section>

                  {/* Items List - Art Style */}
                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[10px] font-bold tracking-widest text-stone-400 uppercase">
                        Kiện hàng
                      </h4>
                      <span className="text-[10px] text-stone-300 italic">
                        {data.items?.length} sản phẩm
                      </span>
                    </div>
                    <div className="space-y-6">
                      {data.items?.map((item: any) => (
                        <div key={item.id} className="group flex gap-4">
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone-50">
                            <ImageWithFallback
                              src={item.productVariantImage}
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                              fill
                            />
                          </div>
                          <div className="flex min-w-0 flex-col justify-center">
                            <Link
                              to="/product/$id"
                              params={{ id: String(item.productId) }}
                              className="hover:underline"
                            >
                              <p className="truncate font-serif text-sm font-medium">
                                {item.productName}
                              </p>
                            </Link>
                            <p className="mt-0.5 text-[11px] text-stone-400">
                              SL: {item.quantity} × {formatVnd(item.price)}
                            </p>
                            <p className="text-primary mt-1 text-xs font-bold">
                              {formatVnd(item.totalPrice)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Financial Summary */}
                  <section className="space-y-3 rounded-[2rem] bg-stone-50 p-6">
                    <div className="flex justify-between text-xs text-stone-500">
                      <span>Tạm tính</span>
                      <span>{formatVnd(data.totalAmount)}</span>
                    </div>
                    {(data.discountAmount ?? 0) > 0 && (
                      <div className="flex justify-between text-xs text-red-400">
                        <span>Ưu đãi</span>
                        <span>-{formatVnd(data.discountAmount ?? 0)}</span>
                      </div>
                    )}
                    <Separator className="bg-stone-200/50" />
                    <div className="flex items-end justify-between pt-2">
                      <span className="text-[10px] font-bold tracking-widest uppercase">
                        Tổng cộng
                      </span>
                      <span className="text-primary font-serif text-2xl">
                        {formatVnd(data.finalAmount)}
                      </span>
                    </div>
                  </section>
                </div>
              )}
            </QueryBoundary>
          </div>

          {/* Action Footer - Floating Style */}
          <div className="absolute right-0 bottom-0 left-0 bg-white/80 p-6 backdrop-blur-md">
            <div className="flex gap-3">
              {order?.status === "SHIPPING" && (
                <Button
                  className="bg-primary h-12 flex-1 rounded-full text-[10px] font-bold tracking-widest uppercase"
                  onClick={() => setShowReview(true)}
                >
                  <Check className="mr-2 size-3" /> Xác nhận & Đánh giá
                </Button>
              )}
              {order?.status === "NEW" && (
                <Button
                  variant="outline"
                  className="h-12 flex-1 rounded-full border-red-100 text-[10px] font-bold tracking-widest text-red-500 uppercase"
                  onClick={() =>
                    updateStatusMutation.mutate({
                      id: orderId,
                      status: "CANCELLED",
                      paymentStatus: order.paymentStatus
                    } as any)
                  }
                >
                  Hủy đơn
                </Button>
              )}
              <Button
                variant="ghost"
                className="h-12 w-12 rounded-full border"
                onClick={() => onOpenChange(false)}
              >
                <XCircle className="size-4 text-stone-400" />
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {order?.items && (
        <ReviewSheet
          items={order.items}
          open={showReview}
          onOpenChange={setShowReview}
          onReviewSubmitted={handleReviewComplete}
          orderId={order.id}
        />
      )}
    </>
  );
}
