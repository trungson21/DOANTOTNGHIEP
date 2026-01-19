"use client";

import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, ShoppingBag, User, Menu } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useAtom } from "jotai";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/lib/stores/cart";
import { cartOpenAtom } from "@/lib/atom/cart";
import { searchOpenAtom } from "@/lib/atom/search";
import { useIsMobile } from "@/hooks/use-mobile";
import { meQueryOptions } from "@/lib/tanstack/options/auth";
import { useQuery } from "@tanstack/react-query";

export function Header() {
  const { scrollY } = useScroll();

  const [, setSearchOpen] = useAtom(searchOpenAtom);
  const isMobile = useIsMobile();
  const navigate = useNavigate();

  const { data: me } = useQuery(meQueryOptions);

  const isAuthenticated = !!me;

  const handleOpenSearch = () => {
    if (isMobile) {
      navigate({ to: "/collection" });
      return;
    }
    setSearchOpen(true);
  };

  /**
   * Cấu hình chiều cao:
   * Trạng thái tĩnh: 7.5rem (120px)
   * Khi cuộn: 5.5rem (88px)
   */
  const headerHeight = useTransform(scrollY, [0, 100], ["7.5rem", "5.5rem"]);
  const logoHeight = useTransform(scrollY, [0, 100], ["3.5rem", "2.5rem"]);

  // Hiệu ứng nền Glassmorphism mờ dần
  const headerBg = useTransform(
    scrollY,
    [40, 120],
    ["oklch(0.985 0.002 250 / 0%)", "oklch(0.985 0.002 250 / 85%)"]
  );

  // Đường kẻ mảnh xuất hiện khi cuộn
  const borderOpacity = useTransform(scrollY, [40, 120], [0, 1]);

  const cartCount = useCartStore((state) => state.items.length);
  const [, setOpen] = useAtom(cartOpenAtom);

  return (
    <motion.nav
      style={{
        height: headerHeight,
        backgroundColor: headerBg,
        backdropFilter: "blur(12px)"
      }}
      className={cn(
        "sticky top-0 z-50 flex items-center justify-between px-6 transition-all duration-500 md:px-16",
        "border-b border-stone-200/0"
      )}
    >
      {/* Hairline border - xuất hiện khi scroll */}
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute inset-x-0 bottom-0 h-[0.5px] bg-stone-200"
      />

      {/* Navigation - Left */}
      <div className="hidden flex-1 items-center gap-10 text-[11px] font-bold tracking-[0.2em] uppercase md:flex">
        <Link to="/" className="group relative py-2 transition-colors hover:text-stone-500">
          Cửa hàng
          <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-stone-950 transition-all group-hover:w-full" />
        </Link>

        <Link
          to="/collection"
          className="group relative py-2 transition-colors hover:text-stone-500"
        >
          Bộ sưu tập
          <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-stone-950 transition-all group-hover:w-full" />
        </Link>

        <Link to="/about" className="group relative py-2 transition-colors hover:text-stone-500">
          Về Leart
          <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-stone-950 transition-all group-hover:w-full" />
        </Link>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="flex flex-1 md:hidden">
        <Button variant="ghost" size="icon" className="rounded-full">
          <Menu className="size-6 stroke-[1.2]" />
        </Button>
      </div>

      {/* Logo - Center */}
      <Link to="/" className="flex shrink-0 items-center justify-center">
        <motion.img
          style={{ height: logoHeight }}
          src="/logo/logo-2.webp"
          alt="Leart Logo"
          className="w-auto transition-all duration-500"
        />
      </Link>

      {/* Actions - Right */}
      <div className="flex flex-1 items-center justify-end gap-1 md:gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-stone-100"
          onClick={handleOpenSearch}
        >
          <Search className="size-5 stroke-[1.2]" />
        </Button>

        <Link to={isAuthenticated ? "/profile" : "/login"} className="hidden sm:block">
          <Button
            variant="ghost"
            size="icon"
            className="relative rounded-full hover:bg-stone-100"
            aria-label={isAuthenticated ? "Tài khoản" : "Đăng nhập"}
          >
            <User className="size-5 stroke-[1.2]" />

            {isAuthenticated && (
              <span
                className="absolute right-1 bottom-1 size-2 rounded-full bg-green-500 ring-2 ring-white"
                aria-hidden
              />
            )}
          </Button>
        </Link>

        <Button
          variant="ghost"
          size="icon"
          className="group relative rounded-full hover:bg-stone-100"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
        >
          <ShoppingBag className="size-5 stroke-[1.2]" />
          {cartCount > 0 && (
            <Badge className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-stone-950 p-0 text-[9px] text-white">
              {cartCount}
            </Badge>
          )}
        </Button>
      </div>
    </motion.nav>
  );
}
