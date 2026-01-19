import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, Outlet, createFileRoute } from "@tanstack/react-router";
import { AlertCircle, Home, Loader2 } from "lucide-react";

import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { AdminSidebar } from "@/components/admin/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

// Mock or real query options for Auth
import { meQueryOptions } from "@/lib/tanstack/options/auth";

export const Route = createFileRoute("/admin")({
  component: AdminLayout
});

function AdminLayout() {
  const { data: me, status } = useQuery(meQueryOptions);

  /**
   * 1. Loading State
   * Minimal, calm loading screen following the 'airy' aesthetic.
   */
  if (status === "pending") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 p-6">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="size-10 animate-spin stroke-[1.5px] text-blue-500" />
          <p className="font-serif text-sm tracking-widest text-stone-400 uppercase">
            Đang khởi tạo hệ thống...
          </p>
        </div>
      </div>
    );
  }

  /**
   * 2. Access Denied State
   * Soft red tones, emphasizing human-centric error messaging.
   */
  if (!me || me.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 p-6">
        <Card className="w-full max-w-lg rounded-[2.5rem] border-none shadow-2xl shadow-stone-200/50">
          <CardContent className="flex flex-col items-center gap-8 py-16 text-center">
            <div className="flex size-20 items-center justify-center rounded-full bg-red-50 text-red-500">
              <AlertCircle className="size-10 stroke-[1.5px]" />
            </div>
            <div className="space-y-3">
              <h1 className="font-serif text-3xl font-normal tracking-tight text-stone-900">
                Quyền truy cập bị hạn chế
              </h1>
              <p className="max-w-[280px] text-sm leading-relaxed text-stone-500">
                Khu vực này chỉ dành cho quản trị viên. Vui lòng quay lại trang chủ.
              </p>
            </div>
            <Button asChild variant="outline" className="rounded-full border-stone-200 px-10">
              <Link to="/">
                <Home className="mr-2 size-4" />
                Về Trang Chủ
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  /**
   * 3. Main Admin Layout
   * The "Canvas" structure.
   */
  return (
    <SidebarProvider className="flex h-screen bg-stone-50/50 font-sans antialiased">
      {/* Navigation Shell */}
      <AdminSidebar />

      <SidebarInset className="flex flex-1 flex-col overflow-hidden bg-transparent">
        {/* Floating Header */}
        <header className="flex h-16 shrink-0 items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="text-stone-400 transition-colors hover:bg-white hover:text-blue-600" />
            <Separator orientation="vertical" className="h-4 bg-stone-200" />
            <AdminBreadcrumb />
          </div>

          <div className="flex items-center gap-4">
            {/* Action Slot (e.g., Notifications or User Menu) */}
            <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500/10" />
            <span className="text-[10px] font-bold tracking-widest text-stone-400 uppercase">
              Hệ thống ổn định
            </span>
          </div>
        </header>

        {/* The Workspace Canvas */}
        <main className="flex-1 overflow-hidden px-4 pb-4">
          <div className="group relative h-full w-full overflow-hidden rounded-[2rem] border border-stone-100 bg-white shadow-sm transition-all duration-500 hover:shadow-md">
            <ScrollArea className="h-full w-full">
              <div className="mx-auto max-w-7xl p-8 lg:p-12">
                <Outlet />
              </div>
            </ScrollArea>

            {/* Subtle Canvas Border Glow */}
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-black/[0.03]" />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
