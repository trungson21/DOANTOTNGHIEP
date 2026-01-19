"use client";

import * as React from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { LayoutDashboard, Package, ShoppingCart, Users, Store, Tags } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { AdminNav } from "@/components/admin/admin-nav";
import { meQueryOptions } from "@/lib/tanstack/options/auth";

const ADMIN_NAV = [
  { label: "Tổng quan", icon: LayoutDashboard, href: "/admin" },
  { label: "Đơn hàng", icon: ShoppingCart, href: "/admin/order" },
  { label: "Sản phẩm", icon: Package, href: "/admin/product" },
  { label: "Danh mục", icon: Tags, href: "/admin/category" },
  { label: "Người dùng", icon: Users, href: "/admin/user" }
];

export function AdminSidebar() {
  const location = useLocation();
  const { data: me } = useQuery(meQueryOptions);

  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      className="border-r border-stone-100 bg-stone-50/50"
    >
      <SidebarHeader className="h-16 justify-center px-6">
        <Link to="/admin" className="flex items-center gap-3">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Store className="size-5" />
          </div>
          <span className="font-serif font-bold tracking-tight text-stone-900 group-data-[collapsible=icon]:hidden">
            Handmade Shop
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-3">
        <SidebarGroup>
          <SidebarGroupLabel className="px-3 text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase group-data-[collapsible=icon]:hidden">
            Quản trị hệ thống
          </SidebarGroupLabel>
          <SidebarMenu className="gap-1">
            {ADMIN_NAV.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive}
                    tooltip={item.label}
                    className={cn(
                      "flex h-11 gap-3 rounded-xl px-3 transition-all duration-200",
                      isActive
                        ? "bg-white text-blue-600 shadow-sm ring-1 ring-stone-100"
                        : "text-stone-500 hover:bg-stone-200/50 hover:text-stone-900"
                    )}
                  >
                    <Link to={item.href}>
                      <item.icon
                        className={cn("size-5", isActive ? "text-blue-600" : "text-stone-400")}
                      />
                      <span className="font-medium tracking-tight">{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-stone-100/50 p-3">
        {/* Pass the 'me' data to AdminNav only if it exists */}
        {me && <AdminNav user={me} />}
      </SidebarFooter>
    </Sidebar>
  );
}

AdminSidebar.displayName = "AdminSidebar";
