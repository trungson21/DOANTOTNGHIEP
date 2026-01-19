"use client";

import type { ColumnDef } from "@tanstack/react-table";
import {
  MoreHorizontal,
  UserCog,
  ShieldAlert,
  ShieldCheck,
  Fingerprint,
  Mail,
  Lock,
  Unlock
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { UserDTO } from "@/lib/types/user";
import { cn } from "@/lib/utils";

interface CreateUserColumnsProps {
  onView: (user: UserDTO) => void;
  onToggleStatus: (user: UserDTO) => void;
}

export const createUserColumns = ({
  onView,
  onToggleStatus
}: CreateUserColumnsProps): ColumnDef<UserDTO>[] => [
  {
    accessorKey: "name",
    header: () => (
      <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
        Định danh
      </span>
    ),
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="flex items-center gap-4">
          <div className="group relative">
            <Avatar className="h-10 w-10 border-2 border-white shadow-sm transition-transform group-hover:scale-105">
              <AvatarImage src={user.avatar ?? ""} alt={user.name} className="object-cover" />
              <AvatarFallback className="bg-stone-100 text-[10px] font-bold text-stone-500">
                {user.name?.substring(0, 2).toUpperCase() || "US"}
              </AvatarFallback>
            </Avatar>
            {user.active && (
              <span className="absolute right-0 bottom-0 block h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 shadow-sm" />
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-stone-900">{user.name}</span>
            <span className="font-mono text-[10px] text-stone-400 italic">@{user.username}</span>
          </div>
        </div>
      );
    }
  },
  {
    accessorKey: "email",
    header: () => (
      <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
        Thông tin liên lạc
      </span>
    ),
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5 text-stone-600">
            <Mail className="size-3 opacity-40" />
            <span className="text-xs font-medium tracking-tight">{user.email}</span>
          </div>
          <span className="pl-4.5 text-[10px] font-bold text-stone-400">
            {user.phone || "No Phone"}
          </span>
        </div>
      );
    }
  },
  {
    accessorKey: "role",
    header: () => (
      <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
        Phân quyền
      </span>
    ),
    cell: ({ row }) => {
      const role = row.getValue("role") as string;
      const isAdmin = role.toLowerCase() === "admin";

      return (
        <Badge
          variant="outline"
          className={cn(
            "rounded-full border-stone-200 px-3 py-0.5 text-[10px] font-black tracking-tighter uppercase shadow-none",
            isAdmin ? "border-stone-900 bg-stone-900 text-white" : "bg-white text-stone-500"
          )}
        >
          {isAdmin ? (
            <ShieldCheck className="mr-1 size-3" />
          ) : (
            <Fingerprint className="mr-1 size-3" />
          )}
          {role}
        </Badge>
      );
    }
  },
  {
    accessorKey: "active",
    header: () => (
      <span className="text-[10px] font-black tracking-widest text-stone-400 uppercase">
        Trạng thái
      </span>
    ),
    cell: ({ row }) => {
      const active = row.getValue("active") as boolean;

      return (
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              active ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" : "bg-stone-300"
            )}
          />
          <span
            className={cn(
              "text-[11px] font-bold tracking-tight uppercase",
              active ? "text-stone-900" : "text-stone-400"
            )}
          >
            {active ? "Access Granted" : "Restricted"}
          </span>
        </div>
      );
    }
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const user = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-8 w-8 rounded-full p-0 transition-colors hover:bg-stone-900 hover:text-white"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-[200px] rounded-2xl border-stone-200 p-2 shadow-2xl"
          >
            <DropdownMenuLabel className="px-3 py-2 text-[10px] font-black tracking-[0.2em] text-stone-400 uppercase">
              Account Control
            </DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => onView(user)}
              className="rounded-xl px-3 py-2.5 text-xs font-bold transition-colors focus:bg-stone-50"
            >
              <UserCog className="mr-2 h-4 w-4 opacity-50" />
              Hồ sơ thành viên
            </DropdownMenuItem>
            <DropdownMenuSeparator className="my-1 bg-stone-100" />
            <DropdownMenuItem
              onClick={() => onToggleStatus(user)}
              className={cn(
                "rounded-xl px-3 py-2.5 text-xs font-bold transition-colors",
                user.active
                  ? "text-rose-500 focus:bg-rose-50 focus:text-rose-600"
                  : "text-emerald-600 focus:bg-emerald-50 focus:text-emerald-600"
              )}
            >
              {user.active ? (
                <>
                  <Lock className="mr-2 h-4 w-4" /> Khóa quyền truy cập
                </>
              ) : (
                <>
                  <Unlock className="mr-2 h-4 w-4" /> Cấp lại quyền
                </>
              )}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }
  }
];
