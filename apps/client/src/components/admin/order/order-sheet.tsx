"use client";

import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Package,
  MapPin,
  Truck,
  Ban,
  CheckCircle2,
  Printer,
  User,
  Phone,
  CreditCard,
  History,
  ArrowRight
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from "@/components/ui/sheet";
import { orderByIdQueryOptions } from "@/lib/tanstack/options/order";
import { QueryBoundary } from "@/components/boundary";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatVnd } from "@/lib/format";
import type { OrderStatus } from "@/lib/types/order";
import { ImageWithFallback } from "@/components/image/image-with-fallback";
import { toast } from "sonner";
import { format } from "date-fns";

interface OrderDetailSheetProps {
  orderId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const getStatusConfig = (status?: OrderStatus) => {
  const configs: Record<string, { label: string; class: string }> = {
    COMPLETED: {
      label: "Hoàn tất giao dịch",
      class: "bg-emerald-50 text-emerald-700 border-emerald-200"
    },
    NEW: { label: "Đang chờ xử lý", class: "bg-blue-50 text-blue-700 border-blue-200" },
    CANCELLED: { label: "Giao dịch đã hủy", class: "bg-stone-100 text-stone-500 border-stone-200" },
    SHIPPING: { label: "Đang vận chuyển", class: "bg-amber-50 text-amber-700 border-amber-200" },
    CONFIRMED: { label: "Đã xác nhận đơn", class: "bg-stone-900 text-white border-stone-900" }
  };
  return (
    configs[status || ""] || { label: status, class: "bg-stone-50 text-stone-600 border-stone-200" }
  );
};

export function OrderDetailSheet({ orderId, open, onOpenChange }: OrderDetailSheetProps) {
  const queryClient = useQueryClient();
  const { data, status, error, refetch } = useQuery({
    ...orderByIdQueryOptions(orderId ?? 0),
    enabled: open && !!orderId
  });

  const updateStatusMutation = useMutation({
    mutationFn: async (newStatus: OrderStatus) => {
      // API call logic here
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success("Hệ thống đã cập nhật trạng thái mới");
    }
  });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className={cn(
          "w-full gap-0 border-l border-stone-200 p-0 sm:max-w-2xl",
          "flex flex-col bg-stone-50/95 backdrop-blur-3xl"
        )}
      >
        {/* Header: Editorial Identity */}
        <div className="relative border-b border-stone-100 bg-white px-10 py-12">
          <div className="relative z-10 flex items-start justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-5 items-center rounded-full bg-stone-100 px-3 text-[9px] font-black tracking-[0.2em] text-stone-500 uppercase">
                  Logistics Archive
                </span>
                <span className="font-mono text-[10px] text-stone-300">
                  Timestamp: {new Date().getFullYear()}
                </span>
              </div>
              <SheetHeader className="space-y-1 text-left">
                <SheetTitle className="font-serif text-5xl font-light tracking-tighter text-stone-900">
                  #{data?.code || "0000"}
                </SheetTitle>
                <SheetDescription className="text-sm font-medium text-stone-400 italic">
                  Hồ sơ lưu trữ chi tiết lịch sử giao dịch và vận hành đơn hàng.
                </SheetDescription>
              </SheetHeader>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="size-12 rounded-full border-stone-100 shadow-sm"
            >
              <Printer className="size-4 text-stone-400" />
            </Button>
          </div>
          <div className="absolute bottom-0 left-10 h-[4px] w-16 bg-stone-900" />
        </div>

        {/* Content: Structured Modules */}
        <div className="flex-1 overflow-y-auto">
          <QueryBoundary data={data} status={status} error={error} onRetry={() => refetch()}>
            {(order) => {
              const [customerName, customerPhone, ...addressParts] = (order.address || "").split(
                " | "
              );
              const fullAddress = addressParts.join(" | ");

              return (
                <div className="animate-in fade-in slide-in-from-right-8 space-y-12 px-10 py-12 duration-700">
                  {/* Phase 1: Status & Timeline */}
                  <section className="grid grid-cols-2 gap-6">
                    <div className="space-y-3 rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
                      <p className="flex items-center gap-2 text-[10px] font-black tracking-widest text-stone-400 uppercase">
                        <History className="size-3" /> Trạng thái hiện tại
                      </p>
                      <Badge
                        className={cn(
                          "rounded-full border px-4 py-1 text-[11px] font-bold shadow-none",
                          getStatusConfig(order.status).class
                        )}
                      >
                        {getStatusConfig(order.status).label}
                      </Badge>
                    </div>
                    <div className="space-y-3 rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
                      <p className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
                        Khởi tạo vận đơn
                      </p>
                      <p className="font-serif text-xl text-stone-900">
                        {order.createdAt ? format(new Date(order.createdAt), "dd.MM.yyyy") : "---"}
                      </p>
                    </div>
                  </section>

                  {/* Phase 2: Customer Identity */}
                  <section className="space-y-4">
                    <h4 className="text-[10px] font-black tracking-[0.2em] text-stone-400 uppercase">
                      Định danh khách hàng
                    </h4>
                    <div className="group overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white transition-all hover:shadow-xl hover:shadow-stone-200/50">
                      <div className="grid grid-cols-2 border-b border-stone-50">
                        <div className="p-8">
                          <p className="mb-1 text-[9px] font-bold tracking-widest text-stone-300 uppercase">
                            Họ tên
                          </p>
                          <p className="font-serif text-2xl text-stone-900">
                            {customerName || "Khách vãng lai"}
                          </p>
                        </div>
                        <div className="bg-stone-50/50 p-8">
                          <p className="mb-1 text-[9px] font-bold tracking-widest text-stone-300 uppercase">
                            Liên hệ
                          </p>
                          <p className="flex items-center gap-2 font-mono text-sm font-bold text-stone-600">
                            <Phone className="size-3 text-stone-300" /> {customerPhone || "---"}
                          </p>
                        </div>
                      </div>
                      <div className="p-8">
                        <p className="mb-2 text-[9px] font-bold tracking-widest text-stone-300 uppercase">
                          Địa chỉ bàn giao
                        </p>
                        <div className="flex gap-3">
                          <MapPin className="size-4 shrink-0 text-stone-900" />
                          <p className="text-sm leading-relaxed font-medium text-stone-600">
                            {fullAddress || "Thông tin địa chỉ chưa được ghi nhận"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Phase 3: Manifest (Items) */}
                  <section className="space-y-4">
                    <h4 className="text-[10px] font-black tracking-[0.2em] text-stone-400 uppercase">
                      Danh mục sản phẩm ({order.items?.length})
                    </h4>
                    <div className="space-y-2">
                      {order.items?.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-5 rounded-3xl border border-stone-100 bg-white p-4 shadow-sm transition-all hover:scale-[1.01]"
                        >
                          <div className="size-20 shrink-0 overflow-hidden rounded-2xl bg-stone-50">
                            <ImageWithFallback
                              src={item.productVariantImage}
                              className="size-full object-cover mix-blend-multiply"
                            />
                          </div>
                          <div className="flex flex-1 flex-col gap-1">
                            <span className="text-[10px] font-bold tracking-tighter text-stone-400 uppercase italic">
                              {item.sku}
                            </span>
                            <p className="line-clamp-1 text-sm font-bold text-stone-900">
                              {item.productName}
                            </p>
                            <p className="text-xs font-medium text-stone-500">
                              {item.quantity} đơn vị &times; {formatVnd(item.price)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-serif text-base font-medium text-stone-900">
                              {formatVnd(item.totalPrice)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Phase 4: Financial Summary (The Black Box) */}
                  <section className="relative overflow-hidden rounded-[3rem] bg-stone-900 p-10 text-white shadow-2xl">
                    <div className="relative z-10 space-y-6">
                      <div className="flex items-center justify-between border-b border-white/10 pb-6">
                        <div className="flex items-center gap-3">
                          <div className="flex size-10 items-center justify-center rounded-full bg-white/10">
                            <CreditCard className="size-5" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold tracking-widest text-stone-500 uppercase">
                              Phương thức
                            </p>
                            <p className="text-xs font-bold">{order.paymentMethod || "COD"}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="border-white/20 text-[10px] text-white">
                          {order.paymentStatus === "PAID" ? "Đã thanh toán" : "Chờ quyết toán"}
                        </Badge>
                      </div>

                      <div className="space-y-3 pt-2">
                        <div className="flex justify-between text-xs text-stone-400">
                          <span>Giá trị hàng hóa</span>
                          <span>{formatVnd(order.totalAmount)}</span>
                        </div>
                        <div className="flex justify-between text-xs text-rose-400">
                          <span>Chiết khấu hệ thống</span>
                          <span>-{formatVnd(order.discountAmount || 0)}</span>
                        </div>
                        <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-4">
                          <span className="text-[10px] font-black tracking-[0.3em] text-stone-500 uppercase">
                            Tổng cộng
                          </span>
                          <span className="font-serif text-5xl leading-none tracking-tighter">
                            {formatVnd(order.finalAmount)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute -top-10 -right-10 size-40 rounded-full bg-white/5 blur-3xl" />
                  </section>
                </div>
              );
            }}
          </QueryBoundary>
        </div>

        {/* Footer Actions: High-Contrast Control Bar */}
        <div className="border-t border-stone-100 bg-white p-8">
          <div className="flex flex-col gap-4">
            <div className="flex gap-3">
              {data?.status === "NEW" && (
                <Button
                  onClick={() => updateStatusMutation.mutate("CONFIRMED" as OrderStatus)}
                  className="h-16 flex-1 rounded-full bg-stone-900 font-black tracking-widest text-white uppercase shadow-xl transition-all hover:bg-stone-800 active:scale-95"
                >
                  Xác nhận đơn <ArrowRight className="ml-2 size-4" />
                </Button>
              )}
              {data?.status === "CONFIRMED" && (
                <Button
                  onClick={() => updateStatusMutation.mutate("SHIPPING" as OrderStatus)}
                  className="h-16 flex-1 rounded-full bg-amber-600 font-black tracking-widest text-white uppercase shadow-xl hover:bg-amber-700"
                >
                  <Truck className="mr-2 size-5" /> Giao hàng ngay
                </Button>
              )}
              {data?.status === "SHIPPING" && (
                <Button
                  onClick={() => updateStatusMutation.mutate("COMPLETED" as OrderStatus)}
                  className="h-16 flex-1 rounded-full bg-emerald-600 font-black tracking-widest text-white uppercase shadow-xl"
                >
                  <CheckCircle2 className="mr-2 size-5" /> Hoàn tất đơn
                </Button>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={() => onOpenChange(false)}
                className="h-12 flex-1 rounded-full font-bold text-stone-400"
              >
                Đóng hồ sơ
              </Button>
              {data?.status !== "CANCELLED" && data?.status !== "COMPLETED" && (
                <Button
                  variant="outline"
                  onClick={() => updateStatusMutation.mutate("CANCELLED" as OrderStatus)}
                  className="h-12 flex-1 rounded-full border-red-100 text-red-500 hover:bg-red-50"
                >
                  <Ban className="mr-2 size-4" /> Hủy giao dịch
                </Button>
              )}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
