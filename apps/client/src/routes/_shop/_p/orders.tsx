"use client";

import * as React from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Package, Clock, CreditCard, Search, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { meQueryOptions } from "@/lib/tanstack/options/auth";
import { createInfiniteOrdersQueryOptions } from "@/lib/tanstack/options/order";
import { QueryBoundary } from "@/components/boundary";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import type { OrderDTO, OrderStatus } from "@/lib/types/order";
import { OrderDetailSheet } from "@/components/layout/profile/order-details-sheet";

export const Route = createFileRoute("/_shop/_p/orders")({
  component: OrdersPage
});

function OrdersPage() {
  const [statusFilter, setStatusFilter] = React.useState<OrderStatus | "ALL">("ALL");
  const [selectedOrderId, setSelectedOrderId] = React.useState<number | null>(null);

  const { data: me } = useQuery(meQueryOptions);

  const {
    data,
    status: orderStatus,
    error: orderError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch: refetchOrders
  } = useInfiniteQuery({
    ...createInfiniteOrdersQueryOptions({
      opts: {
        userId: me?.id,
        paging: { page: 1, limit: 10 },
        ...(statusFilter !== "ALL" && { orderStatus: statusFilter })
      }
    }),
    enabled: !!me?.id
  });

  const orders = data?.pages.flatMap((page) => page.items) ?? [];

  return (
    <div className="bg-card rounded-[2rem] border p-8 shadow-sm md:p-12">
      {/* Header tinh giản */}
      <header className="mb-10 flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <h4 className="font-serif text-3xl font-light">Lịch sử đơn hàng</h4>
          <p className="text-muted-foreground mt-1 text-[11px] tracking-widest uppercase opacity-60">
            Hành trình những món đồ nghệ thuật đến với bạn
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold tracking-widest uppercase opacity-40">
            Lọc theo:
          </span>
          <Select
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value as OrderStatus | "ALL")}
          >
            <SelectTrigger className="border-primary/10 h-9 w-[140px] rounded-full bg-transparent text-[10px] font-bold tracking-wider uppercase">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent className="border-primary/10 rounded-xl">
              <SelectItem value="ALL">Tất cả</SelectItem>
              <SelectItem value="NEW">Chờ xử lý</SelectItem>
              <SelectItem value="SHIPPING">Đang giao</SelectItem>
              <SelectItem value="COMPLETED">Hoàn thành</SelectItem>
              <SelectItem value="CANCELLED">Đã hủy</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </header>

      <QueryBoundary
        data={orders}
        status={orderStatus}
        error={orderError}
        onRetry={() => refetchOrders()}
        emptyFallback={<OrdersEmptyState onReset={() => setStatusFilter("ALL")} />}
        hasNextPage={hasNextPage}
        fetchNextPage={fetchNextPage}
      >
        {(items) => (
          <div className="space-y-4">
            {items.map((order, index) => (
              <motion.div
                key={order.code}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <OrderListItem order={order} onClick={() => setSelectedOrderId(order.id)} />
              </motion.div>
            ))}

            {hasNextPage && (
              <Button
                variant="ghost"
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="text-muted-foreground hover:bg-primary/5 mt-8 h-12 w-full rounded-2xl border border-dashed text-[10px] font-bold tracking-[0.2em] uppercase"
              >
                {isFetchingNextPage ? "Đang tải thêm..." : "Khám phá thêm đơn hàng"}
              </Button>
            )}
          </div>
        )}
      </QueryBoundary>

      <OrderDetailSheet
        orderId={selectedOrderId}
        open={selectedOrderId !== null}
        onOpenChange={(open) => !open && setSelectedOrderId(null)}
      />
    </div>
  );
}

/**
 * Item danh sách đơn hàng với phong cách Minimalist
 */
function OrderListItem({ order, onClick }: { order: OrderDTO; onClick: () => void }) {
  const statusLabels: Record<string, string> = {
    NEW: "Chờ xử lý",
    COMPLETED: "Đã giao",
    CANCELLED: "Đã hủy",
    SHIPPING: "Đang giao"
  };

  return (
    <div
      onClick={onClick}
      className="group hover:bg-primary/[0.02] border-primary/5 hover:border-primary/20 relative flex cursor-pointer flex-col gap-4 rounded-2xl border p-5 transition-all md:flex-row md:items-center md:p-6"
    >
      <div className="flex flex-1 items-center gap-5">
        <div className="bg-primary/5 group-hover:bg-primary/10 flex size-12 items-center justify-center rounded-full transition-colors">
          <Package className="text-primary size-5 stroke-[1.5px]" />
        </div>

        <div className="space-y-1">
          <h5 className="text-sm font-bold tracking-tight">Mã đơn: #{order.code}</h5>
          <div className="text-muted-foreground flex items-center gap-3 text-[10px] font-medium tracking-wider uppercase opacity-60">
            <span className="flex items-center gap-1">
              <Clock className="size-3" />{" "}
              {new Date(order.createdAt || 0).toLocaleDateString("vi-VN")}
            </span>
            <span className="h-1 w-1 rounded-full bg-current" />
            <span>{statusLabels[order.status || "NEW"] || order.status}</span>
          </div>
        </div>
      </div>

      <div className="border-primary/5 flex items-center justify-between border-t pt-4 md:block md:border-none md:pt-0 md:text-right">
        <div className="md:mb-1">
          <span className="text-muted-foreground text-[10px] font-bold tracking-widest uppercase opacity-40">
            Tổng giá trị
          </span>
          <p className="text-primary font-serif text-lg font-medium">
            {order.finalAmount.toLocaleString("vi-VN")}
            <span className="ml-0.5 font-sans text-xs">₫</span>
          </p>
        </div>
        <div className="md:hidden">
          <ArrowRight className="text-primary size-4" />
        </div>
      </div>
    </div>
  );
}

function OrdersEmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <Search className="text-primary/10 mb-4 size-12" />
      <p className="text-muted-foreground font-serif text-lg italic">
        Góc lưu trữ này chưa có dữ liệu
      </p>
      <Button
        variant="link"
        onClick={onReset}
        className="text-primary mt-2 text-[10px] font-bold tracking-widest uppercase"
      >
        Xem tất cả đơn hàng
      </Button>
    </div>
  );
}
