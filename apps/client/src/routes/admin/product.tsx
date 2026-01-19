"use client";

import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAtom } from "jotai";
import {
  Plus,
  Trash,
  PackageSearch,
  Search,
  RefreshCcw,
  Loader2,
  Box,
  ShieldCheck,
  Layers
} from "lucide-react";
import {
  getCoreRowModel,
  useReactTable,
  type SortingState,
  type PaginationState,
  type ColumnFiltersState
} from "@tanstack/react-table";

import { DataTable } from "@/components/admin/table/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebounceValue } from "@/hooks/use-debounce-value";
import { cn } from "@/lib/utils";

// Atoms and Options
import { productSheetOpenAtom, selectedProductIdAtom } from "@/components/admin/product/atoms";
import { createProductColumns } from "@/components/admin/product/columns";
import { ProductSheet } from "@/components/admin/product/product-sheet";
import {
  createInfiniteProductDetailsQueryOptions,
  deleteProductsMutationOptions
} from "@/lib/tanstack/options/product";
import { QueryBoundary } from "@/components/boundary";

export const Route = createFileRoute("/admin/product")({
  component: AdminProducts
});

function AdminProducts() {
  const queryClient = useQueryClient();

  // Table States
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  });

  // UI States (Jotai)
  const [, setProductId] = useAtom(selectedProductIdAtom);
  const [, setOpen] = useAtom(productSheetOpenAtom);

  // Search Logic
  const filterValue = (columnFilters.find((f) => f.id === "filter")?.value as string) ?? "";
  const [debouncedFilter] = useDebounceValue(filterValue, 400);

  // Data Fetching
  const { data, status, error, refetch, isFetching, isFetchingNextPage } = useInfiniteQuery(
    createInfiniteProductDetailsQueryOptions({
      opts: {
        keyword: debouncedFilter || undefined,
        paging: { limit: pagination.pageSize, page: pagination.pageIndex + 1 }
      }
    })
  );

  const products = React.useMemo(() => data?.pages.flatMap((page) => page.items) ?? [], [data]);
  const total = data?.pages[0]?.total ?? 0;

  // Mutations
  const deleteManyMutation = useMutation({
    ...deleteProductsMutationOptions(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    }
  });

  // Column Definitions
  const columns = React.useMemo(
    () =>
      createProductColumns({
        onEdit: (id) => {
          setProductId(id);
          setOpen(true);
        }
      }),
    [setProductId, setOpen]
  );

  const table = useReactTable({
    data: products,
    columns,
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    pageCount: Math.ceil(total / pagination.pageSize),
    state: { pagination, sorting, columnFilters },
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => row.id.toString()
  });

  const selectedCount = table.getSelectedRowModel().rows.length;

  return (
    <div className="min-h-screen bg-stone-50/50 p-8">
      <div className="mx-auto max-w-[1600px] space-y-8">
        {/* Editorial Header */}
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-2xl bg-stone-900 text-white shadow-xl shadow-stone-200">
                <Box className="size-5 stroke-[1.5px]" />
              </div>
              <span className="font-mono text-[10px] font-black tracking-[0.3em] text-stone-400 uppercase">
                Inventory & Catalog
              </span>
            </div>
            <div className="space-y-1">
              <h1 className="font-serif text-5xl font-light tracking-tight text-stone-900">
                Sản phẩm
              </h1>
              <p className="max-w-md text-sm leading-relaxed font-medium text-stone-500">
                Quản lý kho hàng, cập nhật thông tin và kiểm soát tồn kho các mặt hàng thủ công cao
                cấp.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden flex-col items-end px-4 text-right md:flex">
              <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
                Đang lưu kho
              </span>
              <span className="font-serif text-2xl font-medium text-stone-900">
                {total}{" "}
                <span className="font-sans text-sm tracking-tighter text-stone-400 uppercase">
                  Mặt hàng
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

            <Button
              className="h-12 rounded-full bg-stone-900 px-8 font-bold text-white shadow-xl shadow-stone-200 transition-all hover:bg-stone-800 active:scale-95"
              onClick={() => {
                setProductId(null);
                setOpen(true);
              }}
            >
              <Plus className="mr-2 size-4 stroke-[3px]" />
              Thêm sản phẩm
            </Button>
          </div>
        </header>

        {/* Search & Table Card */}
        <main className="relative overflow-hidden rounded-[32px] border border-stone-200 bg-white shadow-2xl shadow-stone-200/40">
          <div className="flex flex-col gap-4 border-b border-stone-100 bg-stone-50/30 px-8 py-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-4">
              <div className="group relative w-full max-w-md">
                <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-stone-400 transition-colors group-focus-within:text-stone-900" />
                <Input
                  placeholder="Tìm theo tên sản phẩm, SKU hoặc định danh..."
                  value={filterValue}
                  onChange={(e) => table.getColumn("filter")?.setFilterValue(e.target.value)}
                  className="h-12 w-full rounded-full border-stone-200 bg-white pr-4 pl-11 text-sm font-medium shadow-sm transition-all focus-visible:ring-stone-900 focus-visible:ring-offset-2"
                />
              </div>

              {selectedCount > 0 && (
                <Button
                  variant="outline"
                  className="animate-in fade-in slide-in-from-left-2 h-12 rounded-full border-rose-100 bg-rose-50 px-6 font-bold text-rose-600 hover:bg-rose-100"
                  onClick={() => {
                    const ids = table
                      .getSelectedRowModel()
                      .rows.map((row) => row.original.id as number);
                    deleteManyMutation.mutate(ids);
                  }}
                  disabled={deleteManyMutation.isPending}
                >
                  <Trash className="mr-2 size-4" />
                  Xóa {selectedCount} mục
                </Button>
              )}
            </div>

            <div className="flex items-center gap-6 text-stone-400">
              <div className="flex items-center gap-2">
                <Layers className="size-4" />
                <span className="text-[10px] font-bold tracking-widest uppercase">
                  Stock Verified
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4" />
                <span className="text-[10px] font-bold tracking-widest uppercase">
                  Secure Catalog
                </span>
              </div>
            </div>
          </div>

          <div className="p-4">
            <QueryBoundary
              status={status}
              data={products}
              error={error}
              onRetry={() => refetch()}
              emptyFallback={
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-stone-50">
                    <PackageSearch className="size-10 text-stone-200" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-900">Kho hàng trống</h3>
                  <p className="mt-2 max-w-xs text-sm font-medium text-stone-400">
                    Không tìm thấy sản phẩm nào phù hợp với tiêu chí tìm kiếm của bạn.
                  </p>
                </div>
              }
            >
              {() => <DataTable table={table} filterable={false} />}
            </QueryBoundary>
          </div>

          {/* Bottom Decor Indicator */}
          <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-stone-100 bg-white px-4 py-1 shadow-md">
            <div className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-[9px] font-black tracking-tighter text-stone-500 uppercase">
              Inventory Engine Active
            </span>
          </div>
        </main>
      </div>

      <ProductSheet />

      {/* Floating Global Status */}
      {isFetching && !isFetchingNextPage && (
        <div className="animate-in fade-in slide-in-from-bottom-4 fixed right-10 bottom-10 z-50 flex items-center gap-3 rounded-full bg-stone-900 px-6 py-3 text-white shadow-2xl">
          <Loader2 className="size-4 animate-spin text-stone-400" />
          <span className="text-[10px] font-black tracking-widest uppercase">
            Đang đồng bộ kho...
          </span>
        </div>
      )}
    </div>
  );
}
