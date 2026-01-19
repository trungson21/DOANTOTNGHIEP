"use client";

import { motion, useScroll, useTransform } from "motion/react";

export function TopBar() {
  const { scrollY } = useScroll();

  // Biến mất hoàn toàn sau khi cuộn 40px
  const opacity = useTransform(scrollY, [0, 40], [1, 0]);
  const y = useTransform(scrollY, [0, 40], [0, -40]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="bg-primary text-primary-foreground z-[60] w-full py-2 text-center text-[10px] font-medium tracking-[0.25em] uppercase"
    >
      Chế tác thủ công — Giao hàng toàn quốc
    </motion.div>
  );
}
