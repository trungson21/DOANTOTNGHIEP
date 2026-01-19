"use client";

import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { User, LogOut, MoreVertical, ShieldCheck, BadgeCheck } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

interface AdminNavProps {
  user: {
    id: string | number;
    name: string;
    email: string;
    role: string;
  };
}

export function AdminNav({ user }: AdminNavProps) {
  const navigate = useNavigate();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className={cn(
                "ring-offset-background h-14 rounded-2xl transition-all duration-200",
                "hover:bg-white hover:shadow-sm data-[state=open]:bg-white data-[state=open]:shadow-sm",
                "border border-transparent data-[state=open]:border-stone-100"
              )}
            >
              <Avatar className="h-9 w-9 rounded-xl border border-stone-100 shadow-sm">
                <AvatarImage
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=f5f5f4&color=78716c&bold=true`}
                  alt={user.name}
                />
                <AvatarFallback className="rounded-xl bg-stone-100 text-xs font-bold text-stone-600 uppercase">
                  {user.name.slice(0, 2)}
                </AvatarFallback>
              </Avatar>

              <div className="ml-3 grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate font-bold tracking-tight text-stone-900">
                  {user.name}
                </span>
                <span className="truncate text-[10px] font-bold tracking-[0.15em] text-stone-400 uppercase">
                  {user.role}
                </span>
              </div>

              <MoreVertical className="ml-auto h-4 w-4 text-stone-300 group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            side="right"
            align="end"
            sideOffset={12}
            className="w-64 rounded-[1.5rem] border border-stone-100 bg-white p-2 shadow-2xl shadow-stone-200/50"
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-3 px-3 py-4 text-left">
                <Avatar className="h-10 w-10 rounded-xl border border-stone-50">
                  <AvatarImage
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=f5f5f4&color=78716c&bold=true`}
                    alt={user.name}
                  />
                  <AvatarFallback className="rounded-xl bg-stone-50 font-bold">
                    {user.name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate text-base font-bold tracking-tight text-stone-900">
                    {user.name}
                  </span>
                  <span className="truncate text-xs font-medium text-stone-400">{user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="mx-2 bg-stone-50" />

            <DropdownMenuGroup className="p-1">
              <DropdownMenuItem
                onClick={() => navigate({ to: "/profile" })} // Updated for admin context
                className="cursor-pointer rounded-xl px-3 py-3 transition-colors focus:bg-blue-50 focus:text-blue-600"
              >
                <User className="mr-3 h-4 w-4 stroke-[1.5px]" />
                <span className="font-medium">Thông tin cá nhân</span>
              </DropdownMenuItem>

              <DropdownMenuItem
                disabled
                className="cursor-not-allowed rounded-xl px-3 py-3 opacity-50"
              >
                <ShieldCheck className="mr-3 h-4 w-4 stroke-[1.5px]" />
                <span className="font-medium">Cài đặt bảo mật</span>
              </DropdownMenuItem>

              <DropdownMenuItem
                disabled
                className="cursor-not-allowed rounded-xl px-3 py-3 transition-colors focus:bg-blue-50 focus:text-blue-600"
              >
                <BadgeCheck className="mr-3 h-4 w-4 stroke-[1.5px]" />
                <span className="font-medium">Nhật ký hoạt động</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator className="mx-2 bg-stone-50" />

            <DropdownMenuItem
              onClick={() => navigate({ to: "/" })}
              className="m-1 cursor-pointer rounded-xl px-3 py-3 text-red-500 transition-colors focus:bg-red-50 focus:text-red-600"
            >
              <LogOut className="mr-3 h-4 w-4 stroke-[1.5px]" />
              <span className="font-bold">Thoát quản trị</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

AdminNav.displayName = "AdminNav";
