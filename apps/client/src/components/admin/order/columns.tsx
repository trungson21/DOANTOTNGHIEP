"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { OrderDTO, OrderStatus } from "@/lib/types/order";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MoreHorizontal,
  CheckCircle2,
  XCircle,
  Eye,
  Truck,
  Clock,
  RotateCcw,
  User,
  CalendarDays,
  CreditCard
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const formatCurrency = (value?: number) => {
  if (typeof value !== "number") return "—";
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(value);
};

// Cấu hình Badge với style tinh tế hơn
const statusMap: Record<
  OrderStatus,
  {
    label: string;
    className: string;
    icon: any;
  }
> = {
  NEW: {
    label: "Đơn Mới",
    className: "bg-stone-100 text-stone-600 border-stone-200",
    icon: Clock
  },
  CONFIRMED: {
    label: "Đã Xác Nhận",
    className: "bg-blue-50 text-blue-700 border-blue-100",
    icon: CheckCircle2
  },
  SHIPPING: {
    label: "Đang Giao",
    className: "bg-amber-50 text-amber-700 border-amber-100",
    icon: Truck
  },
  COMPLETED: {
    label: "Hoàn Tất",
    className: "bg-emerald-50 text-emerald-700 border-emerald-100",
    icon: CheckCircle2
  },
  CANCELLED: {
    label: "Đã Hủy",
    className: "bg-stone-50 text-stone-400 border-stone-200 line-through",
    icon: XCircle
  },
  REFUNDED: {
    label: "Hoàn Tiền",
    className: "bg-rose-50 text-rose-700 border-rose-100",
    icon: RotateCcw
  }
};

export const createOrderColumns = ({
  onUpdate,
  onViewDetails
}: {
  onUpdate: (order: OrderDTO) => void;
  onViewDetails?: (order: OrderDTO) => void;
}): ColumnDef<OrderDTO>[] => [
  {
    accessorKey: "code",
    header: () => (
      <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
        Mã Định Danh
      </span>
    ),
    cell: ({ row }) => (
      <div className="group flex items-center gap-2">
        <div className="size-1.5 rounded-full bg-stone-900 opacity-0 transition-opacity group-hover:opacity-100" />
        <span className="font-mono text-sm font-bold tracking-tighter text-stone-900">
          #{row.original.code ?? "N/A"}
        </span>
      </div>
    )
  },
  {
    accessorKey: "createdAt",
    header: () => (
      <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
        Thời Điểm
      </span>
    ),
    cell: ({ row }) => {
      const value = row.original.createdAt;
      return (
        <div className="flex items-center gap-2 text-stone-500">
          <CalendarDays className="size-3.5 opacity-40" />
          <span className="text-xs font-medium">
            {value ? format(new Date(value), "dd MMM, yyyy") : "—"}
          </span>
        </div>
      );
    }
  },
  {
    accessorKey: "address",
    header: () => (
      <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
        Chủ Thể
      </span>
    ),
    cell: ({ row }) => {
      const address = row.original.address;
      if (!address) return <span className="text-stone-300">—</span>;
      const [name, phone] = address.split(" | ");

      return (
        <div className="flex items-center gap-3">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-stone-100 text-stone-400 transition-colors group-hover:bg-stone-900 group-hover:text-white">
            <User className="size-3.5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-stone-900">{name}</span>
            <span className="text-[10px] font-medium text-stone-400">{phone}</span>
          </div>
        </div>
      );
    }
  },
  {
    accessorKey: "finalAmount",
    header: () => (
      <span className="block text-right text-[10px] font-black tracking-widest text-stone-400 uppercase">
        Giá Trị
      </span>
    ),
    cell: ({ row }) => (
      <div className="text-right">
        <span className="font-serif text-base font-medium text-stone-900">
          {formatCurrency(row.original.finalAmount)}
        </span>
      </div>
    )
  },
  {
    accessorKey: "status",
    header: () => (
      <span className="block text-center text-[10px] font-black tracking-widest text-stone-400 uppercase">
        Trạng Thái
      </span>
    ),
    cell: ({ row }) => {
      const status = row.original.status;
      if (!status) return null;
      const config = statusMap[status];
      const StatusIcon = config.icon;

      return (
        <div className="flex justify-center">
          <Badge
            className={cn(
              "flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold tracking-wider uppercase shadow-none transition-all",
              config.className
            )}
          >
            <StatusIcon className="size-3" />
            {config.label}
          </Badge>
        </div>
      );
    }
  },
  {
    accessorKey: "paymentStatus",
    header: () => (
      <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
        Thanh Toán
      </span>
    ),
    cell: ({ row }) => {
      const isPaid = row.original.paymentStatus === "PAID";
      return (
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "size-2 rounded-full",
              isPaid
                ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                : "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]"
            )}
          />
          <span
            className={cn(
              "text-[11px] font-black tracking-tighter uppercase",
              isPaid ? "text-emerald-600" : "text-rose-600"
            )}
          >
            {isPaid ? "Đã Quyết Toán" : "Chờ Chi Trả"}
          </span>
        </div>
      );
    }
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const order = row.original;
      const currentStatus = order.status;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="size-8 rounded-full p-0 transition-colors hover:bg-stone-900 hover:text-white"
            >
              <MoreHorizontal className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-[200px] rounded-2xl border-stone-200 p-2 shadow-2xl"
          >
            <DropdownMenuLabel className="px-3 py-2 text-[10px] font-black tracking-widest text-stone-400 uppercase">
              Điều phối đơn hàng
            </DropdownMenuLabel>

            <DropdownMenuItem
              className="rounded-xl px-3 py-2.5 text-xs font-bold transition-colors focus:bg-stone-50 focus:text-stone-900"
              onClick={() => onViewDetails?.(order)}
            >
              <Eye className="mr-2 size-4 opacity-50" /> Xem chi tiết
            </DropdownMenuItem>

            <DropdownMenuSeparator className="my-1 bg-stone-100" />

            {/* Quy trình điều phối trạng thái */}
            {currentStatus === "NEW" && (
              <DropdownMenuItem
                className="rounded-xl px-3 py-2.5 text-xs font-bold text-blue-600 focus:bg-blue-50 focus:text-blue-700"
                onClick={() => onUpdate({ ...order, status: "CONFIRMED" })}
              >
                <CheckCircle2 className="mr-2 size-4" /> Xác nhận sản xuất
              </DropdownMenuItem>
            )}

            {currentStatus === "CONFIRMED" && (
              <DropdownMenuItem
                className="rounded-xl px-3 py-2.5 text-xs font-bold text-amber-600 focus:bg-amber-50 focus:text-amber-700"
                onClick={() => onUpdate({ ...order, status: "SHIPPING" })}
              >
                <Truck className="mr-2 size-4" /> Bắt đầu vận chuyển
              </DropdownMenuItem>
            )}

            {currentStatus === "SHIPPING" && (
              <DropdownMenuItem
                className="rounded-xl px-3 py-2.5 text-xs font-bold text-emerald-600 focus:bg-emerald-50 focus:text-emerald-700"
                onClick={() => onUpdate({ ...order, status: "COMPLETED", paymentStatus: "PAID" })}
              >
                <CheckCircle2 className="mr-2 size-4" /> Đánh dấu hoàn tất
              </DropdownMenuItem>
            )}

            {/* Thao tác hủy đơn */}
            {currentStatus !== "COMPLETED" &&
              currentStatus !== "CANCELLED" &&
              currentStatus !== "REFUNDED" && (
                <>
                  <DropdownMenuSeparator className="my-1 bg-stone-100" />
                  <DropdownMenuItem
                    className="rounded-xl px-3 py-2.5 text-xs font-bold text-rose-500 focus:bg-rose-50 focus:text-rose-600"
                    onClick={() => onUpdate({ ...order, status: "CANCELLED" })}
                  >
                    <XCircle className="mr-2 size-4" /> Hủy giao dịch
                  </DropdownMenuItem>
                </>
              )}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }
  }
];
