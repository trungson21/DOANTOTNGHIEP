"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbCurrent: string;
  imageSrc: string;
  height?: string; // e.g., "h-[50vh]"
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumbCurrent,
  imageSrc,
  height = "h-[50vh]",
  className
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative flex min-h-[400px] w-full flex-col items-center justify-center overflow-hidden bg-white px-4 pt-20 text-center",
        height,
        className
      )}
    >
      {/* 1. Background Layer với chuyển động Scale */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src={imageSrc}
          alt={title}
          className="h-full w-full object-cover"
        />
        {/* Lớp phủ Gradient trắng giúp chuyển màu mượt mà */}
        <div className="to-background absolute inset-0 bg-gradient-to-b from-white/20 via-white/40" />
      </div>

      {/* 2. Content Layer */}
      <div className="relative z-10 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl font-light tracking-tight text-neutral-900 md:text-7xl lg:text-8xl"
          >
            {title}
          </motion.h1>

          {/* Breadcrumbs */}
          <nav className="text-primary/60 flex items-center justify-center gap-2 text-[10px] font-bold tracking-[0.4em] uppercase">
            <Link to="/" className="hover:text-primary flex items-center gap-1 transition-colors">
              <Home className="size-3" /> Trang chủ
            </Link>
            <ChevronRight className="size-3 opacity-70" />
            <span className="text-primary/60">{breadcrumbCurrent}</span>
          </nav>

          {/* Trang trí nhỏ dưới tiêu đề */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "80px" }}
            transition={{ duration: 1, delay: 0.8 }}
            className="bg-primary/20 mx-auto h-[1px]"
          />

          {subtitle && (
            <p className="text-muted-foreground mx-auto max-w-xs text-[11px] font-medium tracking-widest uppercase opacity-70">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>

      {/* 3. Phụ kiện decor nhỏ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 2, delay: 1 }}
        className="absolute right-10 bottom-10 hidden lg:block"
      >
        <span className="text-primary font-serif text-[100px] italic select-none">Soul</span>
      </motion.div>
    </section>
  );
}
