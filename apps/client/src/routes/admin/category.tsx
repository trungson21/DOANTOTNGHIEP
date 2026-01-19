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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  RefreshCcw,
  Loader2,
  Search,
  Plus,
  LayoutGrid,
  Layers,
  ShieldCheck,
  PackagePlus
} from "lucide-react";

import {
  createInfiniteCategoriesQueryOptions,
  upsertCategoryMutationOptions,
  deleteCategoryMutationOptions
} from "@/lib/tanstack/options/category";
import { createCategoryColumns } from "@/components/admin/category/columns";
import { CategoryFormSheet } from "@/components/admin/category/category-sheet";
import type { CategoryDTO } from "@/lib/types/category";
import { cn } from "@/lib/utils";
import { QueryBoundary } from "@/components/boundary";

export const Route = createFileRoute("/admin/category")({
  component: AdminCategories
});

function AdminCategories() {
  const queryClient = useQueryClient();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  });

  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryDTO | null>(null);
  const [openForm, setOpenForm] = useState(false);

  // Queries & Mutations
  const { data, status, error, refetch, isFetching, isFetchingNextPage } = useInfiniteQuery(
    createInfiniteCategoriesQueryOptions({
      opts: {
        keyword: keyword || undefined,
        paging: { limit: pagination.pageSize, page: pagination.pageIndex + 1 }
      }
    })
  );

  const categories = useMemo(() => data?.pages.flatMap((p) => p.items) ?? [], [data]);
  const total = useMemo(() => data?.pages[0]?.total ?? 0, [data]);

  const upsertMutation = useMutation({
    ...upsertCategoryMutationOptions(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    }
  });

  const deleteMutation = useMutation({
    ...deleteCategoryMutationOptions(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    }
  });

  const columns = useMemo(
    () =>
      createCategoryColumns({
        onEdit: (category) => {
          setSelectedCategory(category);
          setOpenForm(true);
        },
        onDelete: (id) => deleteMutation.mutate(id)
      }),
    [queryClient]
  );

  const table = useReactTable({
    data: categories,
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
        {/* Editorial Header */}
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-2xl bg-stone-900 text-white shadow-xl shadow-stone-200">
                <LayoutGrid className="size-5 stroke-[1.5px]" />
              </div>
              <span className="font-mono text-[10px] font-black tracking-[0.3em] text-stone-400 uppercase">
                Structure & Taxonomy
              </span>
            </div>
            <div className="space-y-1">
              <h1 className="font-serif text-5xl font-light tracking-tight text-stone-900">
                Danh mục
              </h1>
              <p className="max-w-md text-sm leading-relaxed font-medium text-stone-500">
                Tổ chức hệ thống phân loại sản phẩm, giúp tối ưu hóa trải nghiệm tìm kiếm và điều
                hướng.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden flex-col items-end px-4 text-right md:flex">
              <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
                Phân nhóm
              </span>
              <span className="font-serif text-2xl font-medium text-stone-900">
                {total}{" "}
                <span className="font-sans text-xs tracking-tighter text-stone-400 uppercase">
                  Bộ sưu tập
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
                setSelectedCategory(null);
                setOpenForm(true);
              }}
            >
              <Plus className="mr-2 size-4 stroke-[3px]" />
              Thêm danh mục
            </Button>
          </div>
        </header>

        {/* Main Table Card */}
        <main className="relative overflow-hidden rounded-[32px] border border-stone-200 bg-white shadow-2xl shadow-stone-200/40">
          <div className="flex flex-col gap-4 border-b border-stone-100 bg-stone-50/30 px-8 py-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-4">
              <div className="group relative w-full max-w-md">
                <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-stone-400 transition-colors group-focus-within:text-stone-900" />
                <Input
                  placeholder="Tìm kiếm danh mục sản phẩm..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="h-12 w-full rounded-full border-stone-200 bg-white pr-4 pl-11 text-sm font-medium shadow-sm transition-all focus-visible:ring-stone-900 focus-visible:ring-offset-2"
                />
              </div>
            </div>

            <div className="flex items-center gap-6 text-stone-400">
              <div className="flex items-center gap-2">
                <Layers className="size-4" />
                <span className="text-[10px] font-bold tracking-widest uppercase">
                  Multi-level Support
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4" />
                <span className="text-[10px] font-bold tracking-widest uppercase">
                  Validated Structure
                </span>
              </div>
            </div>
          </div>

          <div className="p-4">
            <QueryBoundary
              status={status}
              data={categories}
              error={error}
              onRetry={() => refetch()}
              emptyFallback={
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-stone-50">
                    <PackagePlus className="size-10 text-stone-200" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-900">
                    Chưa có danh mục
                  </h3>
                  <p className="mt-2 max-w-xs text-sm font-medium text-stone-400">
                    Bắt đầu xây dựng cấu trúc cửa hàng bằng cách thêm danh mục đầu tiên.
                  </p>
                </div>
              }
            >
              {() => <DataTable table={table} filterable={false} />}
            </QueryBoundary>
          </div>

          {/* Bottom Indicator */}
          <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-stone-100 bg-white px-4 py-1 shadow-md">
            <div className="size-1.5 animate-pulse rounded-full bg-blue-500" />
            <span className="text-[9px] font-black tracking-tighter text-stone-500 uppercase">
              Taxonomy Engine Active
            </span>
          </div>
        </main>
      </div>

      <CategoryFormSheet
        open={openForm}
        category={selectedCategory}
        onOpenChange={setOpenForm}
        onSubmit={(values) =>
          upsertMutation.mutate(values, { onSuccess: () => setOpenForm(false) })
        }
      />

      {/* Floating Status Indicator */}
      {isFetching && !isFetchingNextPage && (
        <div className="animate-in fade-in slide-in-from-bottom-4 fixed right-10 bottom-10 z-50 flex items-center gap-3 rounded-full bg-stone-900 px-6 py-3 text-white shadow-2xl">
          <Loader2 className="size-4 animate-spin text-blue-400" />
          <span className="text-[10px] font-black tracking-widest uppercase">
            Đang cập nhật cấu trúc...
          </span>
        </div>
      )}
    </div>
  );
}
