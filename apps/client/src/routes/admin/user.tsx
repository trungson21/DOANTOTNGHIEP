"use client";

import * as React from "react";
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
  Users,
  ShieldCheck,
  UserPlus,
  UserX,
  Fingerprint
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

import {
  createInfiniteUsersQueryOptions,
  setUserActiveMutationOptions
} from "@/lib/tanstack/options/user";
import { createUserColumns } from "@/components/admin/user/columns";
import { UserViewSheet } from "@/components/admin/user/user-sheet";
import { type UserDTO } from "@/lib/types/user";
import { QueryBoundary } from "@/components/boundary";

export const Route = createFileRoute("/admin/user")({
  component: AdminUsers
});

function AdminUsers() {
  const queryClient = useQueryClient();

  // Table States
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  });

  // UI States
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedUser, setSelectedUser] = useState<UserDTO | null>(null);

  // Data Fetching
  const { data, status, error, refetch, isFetching, isFetchingNextPage } = useInfiniteQuery(
    createInfiniteUsersQueryOptions({
      opts: {
        keyword: keyword || undefined,
        status: statusFilter === "ALL" ? undefined : statusFilter === "ACTIVE" ? 1 : 0,
        paging: {
          limit: pagination.pageSize,
          page: pagination.pageIndex + 1
        }
      }
    })
  );

  const users = useMemo(() => data?.pages.flatMap((page) => page.items) ?? [], [data]);
  const total = useMemo(() => data?.pages[0]?.total ?? 0, [data]);

  // Mutations
  const updateMutation = useMutation({
    ...setUserActiveMutationOptions(),
    onSuccess: () => {
      toast.success("Cập nhật quyền truy cập thành công");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    }
  });

  // Column Definitions
  const columns = useMemo(
    () =>
      createUserColumns({
        onView: (user) => setSelectedUser(user),
        onToggleStatus: (user) => {
          updateMutation.mutate({
            ...user,
            active: !user.active
          });
        }
      }),
    []
  );

  const table = useReactTable({
    data: users,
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
                <Users className="size-5 stroke-[1.5px]" />
              </div>
              <span className="font-mono text-[10px] font-black tracking-[0.3em] text-stone-400 uppercase">
                Directory & Permissions
              </span>
            </div>
            <div className="space-y-1">
              <h1 className="font-serif text-5xl font-light tracking-tight text-stone-900">
                Thành viên
              </h1>
              <p className="max-w-md text-sm leading-relaxed font-medium text-stone-500">
                Quản lý thông tin định danh và quyền hạn của các người dùng trong hệ thống.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden flex-col items-end px-4 text-right md:flex">
              <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
                Hồ sơ lưu trữ
              </span>
              <span className="font-serif text-2xl font-medium text-stone-900">
                {total}{" "}
                <span className="font-sans text-xs tracking-tighter text-stone-400 uppercase">
                  Người dùng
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

            {/* <Button className="h-12 rounded-full bg-stone-900 px-8 font-bold text-white shadow-xl shadow-stone-200 transition-all hover:bg-stone-800 active:scale-95">
              <UserPlus className="mr-2 size-4 stroke-[3px]" />
              Mời thành viên
            </Button> */}
          </div>
        </header>

        {/* Search & Table Card */}
        <main className="relative overflow-hidden rounded-[32px] border border-stone-200 bg-white shadow-2xl shadow-stone-200/40">
          <div className="flex flex-col gap-4 border-b border-stone-100 bg-stone-50/30 px-8 py-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-4">
              <div className="group relative w-full max-w-md">
                <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-stone-400 transition-colors group-focus-within:text-stone-900" />
                <Input
                  placeholder="Tìm theo tên, email hoặc username..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="h-12 w-full rounded-full border-stone-200 bg-white pr-4 pl-11 text-sm font-medium shadow-sm transition-all focus-visible:ring-stone-900 focus-visible:ring-offset-2"
                />
              </div>
            </div>

            <div className="flex items-center gap-6 text-stone-400">
              <div className="flex items-center gap-2">
                <Fingerprint className="size-4" />
                <span className="text-[10px] font-bold tracking-widest uppercase">
                  ID Verification
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4" />
                <span className="text-[10px] font-bold tracking-widest uppercase">
                  Encryption Active
                </span>
              </div>
            </div>
          </div>

          <div className="p-4">
            <QueryBoundary
              status={status}
              data={users}
              error={error}
              onRetry={() => refetch()}
              emptyFallback={
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-stone-50">
                    <UserX className="size-10 text-stone-200" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-900">
                    Không có dữ liệu
                  </h3>
                  <p className="mt-2 max-w-xs text-sm font-medium text-stone-400">
                    Danh sách thành viên hiện đang trống hoặc không khớp với tìm kiếm.
                  </p>
                </div>
              }
            >
              {() => <DataTable table={table} filterable={false} />}
            </QueryBoundary>
          </div>

          {/* Bottom Indicator (Same as Product) */}
          <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-stone-100 bg-white px-4 py-1 shadow-md">
            <div className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-[9px] font-black tracking-tighter text-stone-500 uppercase">
              User Directory Synchronized
            </span>
          </div>
        </main>
      </div>

      {/* Slide-over User Detail */}
      <UserViewSheet
        user={selectedUser}
        open={!!selectedUser}
        onOpenChange={(open) => !open && setSelectedUser(null)}
      />

      {/* Floating Status Indicator (Global Sync) */}
      {isFetching && !isFetchingNextPage && (
        <div className="animate-in fade-in slide-in-from-bottom-4 fixed right-10 bottom-10 z-50 flex items-center gap-3 rounded-full bg-stone-900 px-6 py-3 text-white shadow-2xl">
          <Loader2 className="size-4 animate-spin text-stone-400" />
          <span className="text-[10px] font-black tracking-widest uppercase">
            Đang truy vấn danh tính...
          </span>
        </div>
      )}
    </div>
  );
}
