"use client";

import { createFileRoute } from "@tanstack/react-router";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import {
  getCoreRowModel,
  useReactTable,
  type SortingState,
  type PaginationState,
  type ColumnFiltersState
} from "@tanstack/react-table";

import { DataTable } from "@/components/admin/table/data-table";
import {
  createInfiniteOrdersQueryOptions,
  updateOrderMutationOptions
} from "@/lib/tanstack/options/order";
import { createOrderColumns } from "@/components/admin/order/columns";
import { Button } from "@/components/ui/button";
import {
  RefreshCcw,
  Loader2,
  Filter,
  ShoppingBag,
  Sparkles,
  PackageCheck,
  Truck,
  CreditCard
} from "lucide-react";
import { toast } from "sonner";
import type { OrderStatus } from "@/lib/types/order";
import { cn } from "@/lib/utils";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { OrderDetailSheet } from "@/components/admin/order/order-sheet";
import { QueryBoundary } from "@/components/boundary";

export const Route = createFileRoute("/admin/order")({
  component: AdminOrders
});

function AdminOrders() {
  const queryClient = useQueryClient();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  });

  const [statusFilter, setStatusFilter] = useState<OrderStatus | "ALL">("ALL");
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);

  // Queries & Mutations
  const { data, status, error, refetch, isFetching, isFetchingNextPage } = useInfiniteQuery(
    createInfiniteOrdersQueryOptions({
      opts: {
        orderStatus: statusFilter === "ALL" ? undefined : statusFilter,
        paging: {
          limit: pagination.pageSize,
          page: pagination.pageIndex + 1
        }
      }
    })
  );

  const orders = useMemo(() => data?.pages.flatMap((page) => page.items) ?? [], [data]);
  const total = useMemo(() => data?.pages[0]?.total ?? 0, [data]);

  const updateOrderMutation = useMutation({
    ...updateOrderMutationOptions(),
    onSuccess: () => {
      toast.success("Hệ thống đã cập nhật trạng thái đơn hàng");
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
    onError: () => toast.error("Không thể xử lý yêu cầu cập nhật")
  });

  const columns = useMemo(
    () =>
      createOrderColumns({
        onUpdate: (order) => updateOrderMutation.mutate(order),
        onViewDetails: (order) => setSelectedOrderId(order.id)
      }),
    []
  );

  const table = useReactTable({
    data: orders,
    columns,
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    pageCount: Math.ceil(total / pagination.pageSize),
    state: { pagination, sorting, columnFilters },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <div className="min-h-screen bg-stone-50/50 p-8">
      <div className="mx-auto max-w-[1600px] space-y-8">
        {/* Editorial Header Section */}
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-2xl bg-stone-900 text-white shadow-xl shadow-stone-200">
                <ShoppingBag className="size-5 stroke-[1.5px]" />
              </div>
              <span className="font-mono text-[10px] font-black tracking-[0.3em] text-stone-400 uppercase">
                Fulfillment & Operations
              </span>
            </div>
            <div className="space-y-1">
              <h1 className="font-serif text-5xl font-light tracking-tight text-stone-900">
                Đơn hàng
              </h1>
              <p className="max-w-md text-sm leading-relaxed font-medium text-stone-500">
                Quản lý quy trình vận hành, theo dõi trạng thái kiện hàng và tối ưu hóa hậu cần.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden flex-col items-end px-4 text-right md:flex">
              <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
                Lưu lượng hệ thống
              </span>
              <span className="font-serif text-2xl font-medium text-stone-900">
                {total}{" "}
                <span className="font-sans text-xs tracking-tighter text-stone-400 uppercase">
                  Kiện hàng
                </span>
              </span>
            </div>

            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full border-stone-200 bg-white shadow-sm transition-all hover:bg-stone-50"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              <RefreshCcw className={cn("size-4 text-stone-400", isFetching && "animate-spin")} />
            </Button>
          </div>
        </header>

        {/* Dashboard Main Area */}
        <main className="relative overflow-hidden rounded-[32px] border border-stone-200 bg-white shadow-2xl shadow-stone-200/40">
          <div className="flex flex-col gap-4 border-b border-stone-100 bg-stone-50/30 px-8 py-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-white px-5 py-2.5 shadow-sm transition-all focus-within:ring-2 focus-within:ring-stone-900/10">
                <Filter className="size-3.5 text-stone-400" />
                <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
                  Trạng thái:
                </span>
                <Select
                  value={statusFilter}
                  onValueChange={(value) => setStatusFilter(value as OrderStatus | "ALL")}
                >
                  <SelectTrigger className="h-auto border-none bg-transparent p-0 text-sm font-bold text-stone-900 shadow-none focus:ring-0">
                    <SelectValue placeholder="Lọc đơn hàng" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-stone-200 shadow-2xl">
                    <SelectItem value="ALL" className="font-medium">
                      Tất cả đơn hàng
                    </SelectItem>
                    <SelectItem value="NEW" className="font-medium">
                      Mới (Chờ xử lý)
                    </SelectItem>
                    <SelectItem value="CONFIRMED" className="font-medium text-blue-600">
                      Đã xác nhận
                    </SelectItem>
                    <SelectItem value="SHIPPING" className="font-medium text-amber-600">
                      Đang giao hàng
                    </SelectItem>
                    <SelectItem value="COMPLETED" className="font-medium text-emerald-600">
                      Hoàn thành
                    </SelectItem>
                    <SelectItem value="CANCELLED" className="font-medium text-stone-400">
                      Đã hủy
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-6 text-stone-400">
              <div className="flex items-center gap-2">
                <Truck className="size-4" />
                <span className="text-[10px] font-bold tracking-widest uppercase">
                  Global Delivery
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="size-4" />
                <span className="text-[10px] font-bold tracking-widest uppercase">
                  Secure Payments
                </span>
              </div>
            </div>
          </div>

          <div className="p-4">
            <QueryBoundary
              status={status}
              data={orders}
              error={error}
              onRetry={() => refetch()}
              emptyFallback={
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-stone-50">
                    <PackageCheck className="size-10 text-stone-200" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-900">
                    Không tìm thấy kiện hàng
                  </h3>
                  <p className="mt-2 max-w-xs text-sm font-medium text-stone-400">
                    Hiện tại không có đơn hàng nào khớp với bộ lọc của bạn.
                  </p>
                </div>
              }
            >
              {() => <DataTable table={table} filterable={false} />}
            </QueryBoundary>
          </div>

          {/* Bottom Branding Label */}
          <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-stone-100 bg-white px-4 py-1 shadow-md">
            <div className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-[9px] font-black tracking-tighter text-stone-500 uppercase">
              Logistics Monitor Active
            </span>
          </div>
        </main>
      </div>

      <OrderDetailSheet
        orderId={selectedOrderId}
        open={selectedOrderId !== null}
        onOpenChange={(open) => !open && setSelectedOrderId(null)}
      />

      {/* Global Sync Indicator */}
      {isFetching && !isFetchingNextPage && (
        <div className="animate-in fade-in slide-in-from-bottom-4 fixed right-10 bottom-10 z-50 flex items-center gap-3 rounded-full border border-white/10 bg-stone-900 px-6 py-3 text-white shadow-2xl">
          <Loader2 className="size-4 animate-spin text-amber-400" />
          <span className="text-[10px] font-black tracking-widest uppercase">
            Cập nhật vận đơn...
          </span>
        </div>
      )}
    </div>
  );
}
