"use client";

import * as React from "react";
import { Link } from "@tanstack/react-router";
import { SendHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-background border-border/40 border-t px-6 pt-24 pb-12 md:px-12">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
        {/* Cột 1: Thương hiệu & Triết lý */}
        <div className="space-y-8 md:col-span-4">
          <Link to="/">
            <img
              src="/logo/logo.webp"
              alt="Leart"
              className="h-10 w-auto opacity-80 grayscale transition-all hover:grayscale-0"
            />
          </Link>
          <p className="text-primary/70 font-serif text-2xl leading-relaxed text-balance italic">
            "Sự tĩnh lặng tìm thấy trong những tạo tác từ đôi bàn tay."
          </p>
          <div className="space-y-2">
            <p className="text-muted-foreground font-sans text-xs tracking-widest uppercase">
              Xưởng chế tác
            </p>
            <p className="text-muted-foreground/80 font-sans text-sm">
              123 Đường Nghệ Nhân, Phường Thủ Công,
              <br />
              TP. Hồ Chí Minh, Việt Nam.
            </p>
          </div>
        </div>

        {/* Cột 2: Điều hướng nhanh */}
        <div className="space-y-6 md:col-span-2">
          <h4 className="text-primary font-sans text-[11px] font-bold tracking-[0.2em] uppercase">
            Cửa hàng
          </h4>
          <ul className="text-muted-foreground space-y-4 font-sans text-sm">
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Tất cả sản phẩm
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Gốm mộc (Ceramics)
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Nến thơm & Tinh dầu
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Bộ sưu tập mới
              </Link>
            </li>
          </ul>
        </div>

        {/* Cột 3: Hỗ trợ khách hàng */}
        <div className="space-y-6 md:col-span-2">
          <h4 className="text-primary font-sans text-[11px] font-bold tracking-[0.2em] uppercase">
            Thông tin
          </h4>
          <ul className="text-muted-foreground space-y-4 font-sans text-sm">
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Chính sách vận chuyển
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Đổi trả & Hoàn tiền
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Câu hỏi thường gặp
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Liên hệ
              </Link>
            </li>
          </ul>
        </div>

        {/* Cột 4: Đăng ký nhận tin (Newsletter) */}
        <div className="space-y-6 md:col-span-4">
          <h4 className="text-primary font-sans text-[11px] font-bold tracking-[0.2em] uppercase">
            Bản tin Leart
          </h4>
          <p className="text-muted-foreground font-sans text-sm leading-relaxed">
            Nhận thông báo sớm nhất về các đợt mở bán giới hạn và câu chuyện từ xưởng gốm.
          </p>
          <form className="relative mt-4" onSubmit={(e) => e.preventDefault()}>
            <Input
              type="email"
              placeholder="Địa chỉ email của bạn"
              className="border-primary/20 focus-visible:border-primary rounded-none border-x-0 border-t-0 border-b bg-transparent px-0 py-6 text-sm transition-all focus-visible:ring-0"
            />
            <Button
              variant="ghost"
              size="sm"
              className="group absolute top-1/2 right-0 -translate-y-1/2 p-0 hover:bg-transparent"
            >
              <span className="mr-2 font-sans text-[10px] font-bold tracking-widest uppercase transition-all group-hover:mr-3">
                Gửi đi
              </span>
              <SendHorizontal className="size-4 stroke-[1.5]" />
            </Button>
          </form>
        </div>
      </div>

      <Separator className="bg-primary/5 mt-20 mb-10" />

      {/* Footer Bottom */}
      <div className="text-muted-foreground flex flex-col items-center justify-between gap-6 font-sans text-[10px] tracking-[0.15em] uppercase md:flex-row">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          <p>© 2026 LEART. Handmade with passion.</p>
          <Link to="/" className="hover:text-primary">
            Quyền riêng tư
          </Link>
          <Link to="/" className="hover:text-primary">
            Điều khoản
          </Link>
        </div>

        <div className="flex items-center gap-8">
          <a href="#" className="hover:text-primary transition-colors">
            Instagram
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Facebook
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Pinterest
          </a>
        </div>
      </div>
    </footer>
  );
}

Footer.displayName = "Footer";
