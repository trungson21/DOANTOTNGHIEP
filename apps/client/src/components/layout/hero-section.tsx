"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export function HeroSection() {
  return (
    <section className="bg-background relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-20">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="/slide/slide-1.webp"
          alt="Handmade Craft"
          className="h-full w-full object-cover"
        />
        <div className="from-background/0 via-background/20 to-background absolute inset-0 bg-gradient-to-b" />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 container px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <span className="text-primary/60 inline-block text-[11px] font-bold tracking-[0.4em] uppercase">
            Since 2026 — Crafted with Soul
          </span>

          <h1 className="mx-auto max-w-4xl text-6xl leading-[1.1] font-light md:text-8xl lg:text-9xl">
            Nghệ thuật từ <br />
            <span className="italic">Đôi tay mộc</span>
          </h1>

          <p className="text-muted-foreground mx-auto max-w-lg font-sans text-base md:text-lg">
            Nơi những khối đất sét vô hình trở thành những tác phẩm mang tâm hồn, kể câu chuyện về
            sự tĩnh lặng và thủ công.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
            <Link to="/collection">
              <Button
                size="lg"
                className="shadow-primary/20 h-14 rounded-full px-10 text-[11px] font-bold tracking-widest uppercase shadow-2xl transition-transform hover:scale-105"
              >
                Xem sản phẩm
              </Button>
            </Link>
            <Link to="/about">
              <Button
                variant="outline"
                size="lg"
                className="border-primary/20 hover:bg-primary/5 h-14 rounded-full bg-transparent px-10 text-[11px] font-bold tracking-widest uppercase transition-transform hover:scale-105"
              >
                Về chúng tôi
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Trang trí góc (Decor) */}
      <motion.img
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        src="/title/title-decor-left.webp"
        className="absolute bottom-12 left-12 hidden w-32 opacity-20 lg:block"
        alt="decor"
      />
    </section>
  );
}
