"use client";

import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tags,
  ArrowRight,
  Activity
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Types for navigation
interface AdminNavItem {
  name: string;
  url: string;
  icon: React.ElementType;
  description: string;
}

const adminItems: AdminNavItem[] = [
  {
    name: "Dashboard",
    url: "/admin",
    icon: LayoutDashboard,
    description: "Tổng quan hệ thống và các chỉ số vận hành."
  },
  {
    name: "Sản phẩm",
    url: "/admin/product",
    icon: Package,
    description: "Quản lý kho hàng, cập nhật giá và tồn kho."
  },
  {
    name: "Đơn hàng",
    url: "/admin/order",
    icon: ShoppingCart,
    description: "Theo dõi trạng thái và xử lý vận chuyển."
  },
  {
    name: "Người dùng",
    url: "/admin/user",
    icon: Users,
    description: "Phân quyền và quản lý thông tin nhân sự."
  },
  {
    name: "Danh mục",
    url: "/admin/category",
    icon: Tags,
    description: "Cấu trúc phân loại sản phẩm và menu."
  }
];

export const Route = createFileRoute("/admin/")({
  component: AdminHome
});

function AdminHome() {
  const filteredItems = adminItems.filter((item) => item.url !== "/admin");

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header Section */}
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12 space-y-4"
      >
        <div className="flex items-center gap-3 text-stone-400">
          <div className="h-[1px] w-10 bg-blue-200" />
          <span className="text-[10px] font-bold tracking-[0.3em] text-blue-600/60 uppercase">
            Hệ thống quản trị
          </span>
        </div>

        <h1 className="font-serif text-4xl font-normal tracking-tight text-stone-900 md:text-6xl">
          Xin chào, <span className="text-blue-600/20 italic">Quản trị viên</span>
        </h1>

        <p className="max-w-md text-sm leading-relaxed text-stone-500">
          Chào mừng bạn quay lại không gian làm việc. Vui lòng chọn một phân khu để bắt đầu quản lý
          cửa hàng thủ công của mình.
        </p>
      </motion.header>

      {/* Navigation Portal Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.url}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Link
              to={item.url}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-stone-100 bg-white p-8 transition-all hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5"
            >
              <div className="flex items-start justify-between">
                <div className="rounded-2xl bg-stone-50 p-3 text-stone-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <item.icon className="h-6 w-6" />
                </div>
                <div className="rounded-full bg-stone-50 p-2 opacity-0 transition-all group-hover:opacity-100">
                  <ArrowRight className="h-4 w-4 text-blue-600" />
                </div>
              </div>

              <div className="relative z-10 mt-12">
                <h3 className="font-serif text-2xl font-medium text-stone-900">{item.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-stone-400">{item.description}</p>
              </div>

              {/* Decorative Background Letter */}
              <span className="absolute -right-2 -bottom-6 font-serif text-[10rem] font-bold text-stone-50 transition-colors select-none group-hover:text-blue-50/50">
                {item.name[0]}
              </span>
            </Link>
          </motion.div>
        ))}

        {/* System Status Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col justify-center rounded-[2rem] bg-stone-900 p-8 text-white"
        >
          <div className="flex items-center gap-2">
            <Activity className="size-4 text-emerald-400" />
            <p className="text-[10px] font-bold tracking-widest text-stone-500 uppercase">
              Hệ thống trực tuyến
            </p>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </div>
            <span className="text-sm font-medium">Hoạt động bình thường</span>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-stone-400 italic">
            Dữ liệu được đồng bộ hóa theo thời gian thực với máy chủ cửa hàng.
          </p>
        </motion.div>
      </div>

      {/* Footer info */}
      <footer className="mt-20 flex items-center justify-between border-t border-stone-100 pt-8 text-[10px] font-medium tracking-widest text-stone-400 uppercase">
        <p>© 2026 Handmade Shop Portal</p>
        <div className="flex gap-6">
          <a href="#" className="transition-colors hover:text-blue-600">
            Tài liệu
          </a>
          <a href="#" className="transition-colors hover:text-blue-600">
            Hỗ trợ
          </a>
        </div>
      </footer>
    </div>
  );
}
