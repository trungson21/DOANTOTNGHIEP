"use client";

import * as React from "react";
import { useAtom } from "jotai";
import { useQuery } from "@tanstack/react-query";
import { X, Sparkles, PenTool } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { productSheetOpenAtom, selectedProductIdAtom } from "./atoms";
import { createProductDetailsQueryOptions } from "@/lib/tanstack/options/product";
import { ProductForm } from "@/components/admin/product/product-form";

export function ProductSheet() {
  const [open, setOpen] = useAtom(productSheetOpenAtom);
  const [id] = useAtom(selectedProductIdAtom);

  const { data, isLoading } = useQuery({
    ...createProductDetailsQueryOptions({ id: id ?? 0 }),
    enabled: !!id && open
  });

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        className={cn(
          "w-full border-l border-stone-200 p-0 sm:max-w-4xl",
          "flex flex-col bg-white" // Clean white background for clarity in forms
        )}
      >
        {/* Header: Elevated & Branding */}
        <div className="relative border-b border-stone-100 bg-stone-50/50 px-10 py-12">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold tracking-[0.15em] text-white uppercase">
                  Product Core
                </span>
                {id && (
                  <span className="font-mono text-[11px] font-bold text-stone-400 underline decoration-stone-200 underline-offset-4">
                    REF: OAK-{id}
                  </span>
                )}
              </div>

              <SheetHeader className="text-left">
                <SheetTitle className="font-serif text-5xl font-medium tracking-tight text-stone-900">
                  {id ? "Cập nhật" : "Khai báo"} sản phẩm
                </SheetTitle>
                <SheetDescription className="text-base font-medium text-stone-500">
                  {id
                    ? "Tinh chỉnh thông số và thuộc tính của sản phẩm."
                    : "Thiết lập thuộc tính cơ bản cho sản phẩm mới."}
                </SheetDescription>
              </SheetHeader>
            </div>
          </div>
          <div className="absolute bottom-0 left-10 h-1 w-20 rounded-t-full bg-blue-600" />
        </div>

        {/* Form Content Area */}
        <div className="flex-1 overflow-y-auto px-10 py-12">
          {isLoading ? (
            <div className="flex h-full flex-col items-center justify-center gap-6">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-stone-100 border-t-blue-600" />
              <p className="font-serif text-stone-400 italic">Đang đồng bộ dữ liệu kho...</p>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              <ProductForm product={data} onClose={() => setOpen(false)} />
            </div>
          )}
        </div>

        {/* Signature Footer */}
        <div className="border-t border-stone-100 bg-stone-50/80 px-10 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-stone-400">
              <PenTool className="size-4" />
              <span className="text-[10px] font-bold tracking-widest uppercase">
                Admin Management Console
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setOpen(false)}
              className="rounded-xl text-stone-500 hover:bg-stone-200/50"
            >
              Hủy bỏ
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
