"use client";

import * as React from "react";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/_auth")({
  component: AuthLayout
});

function AuthLayout() {
  const year = new Date().getFullYear();

  return (
    /**
     * Thay đổi min-h thành h-auto trên mobile để tránh tràn,
     * dùng justify-start thay vì justify-center để kiểm soát vị trí top.
     */
    <main className="relative flex min-h-screen w-full flex-col items-center justify-start px-4">
      {/* Nút quay lại - Giữ fixed hoặc absolute tùy theo ý đồ cuộn trang */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed top-8 left-4 z-50 md:left-12"
      >
        <Link
          to="/"
          className="group text-muted-foreground hover:text-primary flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] uppercase transition-colors"
        >
          <ChevronLeft className="size-3 transition-transform group-hover:-translate-x-1" />
          Trang chủ
        </Link>
      </motion.div>
      {/* Vùng đệm (Padding Top): 
          Sử dụng pt-24 (mobile) và pt-32 (desktop) để đẩy form xuống thấp hơn,
          giúp tiêu đề form không bị dính sát vào thanh địa chỉ trình duyệt.
      */}
      <div className="flex w-full flex-1 flex-col items-center pt-12 pb-10 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full justify-center"
        >
          <Outlet />
        </motion.div>
      </div>
      {/* Footer mờ ảo ở cuối trang */}
      <footer className="w-full py-8 text-center">
        <span className="text-muted-foreground/20 text-[10px] tracking-[0.5em] uppercase">
          © {year} Leart Handmade Craft
        </span>
      </footer>
    </main>
  )
}
