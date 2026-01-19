"use client";

import { type ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Pencil, Star, Eye, ExternalLink } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from "@/components/ui/dropdown-menu";
import type { ProductDTO } from "@/lib/types/product";
import { ImageWithFallback } from "@/components/image/image-with-fallback";
import { cn } from "@/lib/utils";

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(value);
};

export const createProductColumns = ({
  onEdit
}: {
  onEdit: (id: number) => void;
}): ColumnDef<ProductDTO>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        className="rounded-md border-stone-300 data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600"
        checked={
          table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        className="rounded-md border-stone-300 data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600"
        checked={row.getIsSelected()}
        onCheckedChange={(v) => row.toggleSelected(!!v)}
      />
    ),
    enableSorting: false,
    enableHiding: false
  },
  {
    accessorKey: "thumbnail",
    header: "Sản phẩm",
    cell: ({ row }) => {
      const src = row.original.thumbnail || row.original.image?.[0];
      return (
        <div className="group flex items-center gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-stone-100 bg-stone-50 shadow-sm transition-all group-hover:shadow-md">
            {src ? (
              <ImageWithFallback
                src={src}
                alt={row.original.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-stone-300">
                <span className="text-[10px] font-bold tracking-tighter uppercase">N/A</span>
              </div>
            )}
          </div>
          <div className="flex flex-col truncate">
            <span className="max-w-[240px] truncate font-bold tracking-tight text-stone-900">
              {row.original.name}
            </span>
            <span className="text-[10px] font-bold tracking-[0.1em] text-stone-400 uppercase">
              SKU: {row.original.id}
            </span>
          </div>
        </div>
      );
    }
  },
  {
    accessorKey: "categoryName",
    header: "Phân loại",
    cell: ({ row }) => (
      <div className="flex">
        <Badge
          variant="secondary"
          className="rounded-lg border-none bg-stone-100 px-2.5 py-1 text-[11px] font-bold text-stone-600"
        >
          {row.original.categoryName || "Chưa phân loại"}
        </Badge>
      </div>
    )
  },
  {
    id: "price",
    header: "Giá niêm yết",
    cell: ({ row }) => {
      const { minPrice, maxPrice, originalMinPrice } = row.original;
      const hasDiscount = originalMinPrice > minPrice;

      return (
        <div className="flex flex-col">
          <span className="font-mono font-bold tracking-tighter text-blue-700">
            {formatCurrency(minPrice)}
          </span>
          {hasDiscount && (
            <span className="text-[10px] font-medium text-stone-400 line-through decoration-red-400/50">
              {formatCurrency(originalMinPrice)}
            </span>
          )}
        </div>
      );
    }
  },
  {
    accessorKey: "avgRating",
    header: "Đánh giá",
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <div className="flex items-center gap-1 rounded-full border border-amber-100/50 bg-amber-50 px-2 py-0.5">
          <Star className="size-3 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-amber-700">
            {row.original.avgRating?.toFixed(1) || "0.0"}
          </span>
        </div>
      </div>
    )
  },
  {
    accessorKey: "active",
    header: "Trạng thái",
    cell: ({ row }) => {
      const active = row.original.active;
      return (
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "size-1.5 rounded-full",
              active ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-stone-300"
            )}
          />
          <span
            className={cn(
              "text-xs font-bold tracking-wider uppercase",
              active ? "text-emerald-700" : "text-stone-400"
            )}
          >
            {active ? "Công khai" : "Bản nháp"}
          </span>
        </div>
      );
    }
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="flex justify-end gap-1">
        <Button
          size="icon"
          variant="ghost"
          onClick={() => onEdit(row.original.id)}
          className="h-9 w-9 rounded-xl text-stone-400 hover:bg-blue-50 hover:text-blue-600"
        >
          <Pencil className="h-4 w-4 stroke-[2.5px]" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" variant="ghost" className="h-9 w-9 rounded-xl text-stone-400">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-52 rounded-2xl border-stone-100 p-2 shadow-2xl"
          >
            <DropdownMenuLabel className="px-3 py-2 text-[10px] font-bold tracking-widest text-stone-400 uppercase">
              Thao tác
            </DropdownMenuLabel>
            <DropdownMenuItem
              className="cursor-pointer rounded-xl px-3 py-2.5 focus:bg-stone-50"
              onSelect={() => window.open(`/product/${row.original.id}`, "_blank")}
            >
              <ExternalLink className="mr-2 h-4 w-4 text-stone-400" />
              <span className="font-medium text-stone-700">Xem cửa hàng</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    )
  }
];
