"use client";

import * as React from "react";
import {
  Tag,
  AlignLeft,
  Settings2,
  FolderOpen,
  Sparkles,
  Layers,
  Image as ImageIcon
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { CategoryDTO } from "@/lib/types/category";

export function CategoryFormSheet({
  open,
  category,
  onOpenChange,
  onSubmit
}: {
  open: boolean;
  category: CategoryDTO | null;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: Partial<CategoryDTO>) => void;
}) {
  const [name, setName] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [thumbnail, setThumbnail] = React.useState("");

  React.useEffect(() => {
    if (open) {
      setName(category?.name ?? "");
      setDescription(category?.description ?? "");
    }
  }, [category, open]);

  const handleSave = () => {
    onSubmit({
      id: category?.id,
      name,
      description
    });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className={cn(
          "w-full gap-0 border-l border-stone-200 p-0 sm:max-w-2xl",
          "flex flex-col bg-stone-50/95 backdrop-blur-2xl"
        )}
      >
        {/* Header Section: Phong cách Editorial sang trọng */}
        <div className="relative overflow-hidden bg-white px-10 py-12 shadow-sm">
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-stone-900 text-white">
                <Layers className="size-4" />
              </div>
              <span className="font-mono text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">
                Thông tin phân loại
              </span>
            </div>

            <SheetHeader className="space-y-1 text-left">
              <SheetTitle className="font-serif text-5xl font-light tracking-tight text-stone-900">
                {category ? "Cập nhật" : "Khởi tạo mới"}
              </SheetTitle>
              <SheetDescription className="max-w-[85%] text-sm leading-relaxed font-medium text-stone-400">
                {category
                  ? `Tinh chỉnh bản sắc thị giác và thông tin chi tiết cho danh mục "${category.name}".`
                  : "Thiết lập một không gian lưu trữ mới để phân loại các tác phẩm trong bộ sưu tập của bạn."}
              </SheetDescription>
            </SheetHeader>
          </div>

          <Sparkles className="absolute -top-6 -right-6 size-40 rotate-12 opacity-[0.02]" />
          <div className="absolute bottom-0 left-10 h-[4px] w-20 bg-stone-900" />
        </div>

        {/* Content Section */}
        <div className="flex-1 overflow-y-auto">
          <div className="animate-in fade-in slide-in-from-right-8 space-y-12 px-10 py-12 duration-700 ease-out">
            <div className="grid gap-10">
              {/* Tên danh mục */}
              <div className="group space-y-3">
                <Label className="flex items-center gap-2.5 text-[10px] font-black tracking-widest text-stone-400 uppercase transition-colors group-focus-within:text-stone-900">
                  <Tag className="size-3.5 text-stone-300 group-focus-within:text-stone-900" />
                  Định danh danh mục
                </Label>
                <Input
                  placeholder="VD: Bộ sưu tập Đương Đại..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-16 rounded-none border-0 border-b border-stone-200 bg-transparent px-0 text-2xl font-light tracking-tight transition-all placeholder:text-stone-200 focus-visible:border-stone-900 focus-visible:ring-0"
                />
              </div>

              {/* Mô tả chi tiết */}
              <div className="group space-y-3">
                <Label className="flex items-center gap-2.5 text-[10px] font-black tracking-widest text-stone-400 uppercase transition-colors group-focus-within:text-stone-900">
                  <AlignLeft className="size-3.5 text-stone-300 group-focus-within:text-stone-900" />
                  Lời dẫn (Curatorial Statement)
                </Label>
                <Textarea
                  placeholder="Mô tả cốt lõi thẩm mỹ của nhóm sản phẩm này..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[180px] resize-none rounded-2xl border-stone-200 bg-white p-6 text-base leading-relaxed text-stone-600 shadow-sm ring-offset-stone-50 transition-all focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-4"
                />
              </div>
            </div>

            {/* Ghi chú quản trị */}
            <div className="flex items-start gap-5 rounded-[32px] bg-stone-200/30 p-8">
              <FolderOpen className="mt-1 size-5 shrink-0 text-stone-400" />
              <div className="space-y-1">
                <p className="text-xs font-bold tracking-widest text-stone-900 uppercase">
                  Lưu ý cấu trúc
                </p>
                <p className="text-sm leading-relaxed font-medium text-stone-500">
                  Danh mục đóng vai trò là khung xương của cửa hàng. Tên danh mục nên gợi cảm hứng
                  nhưng vẫn đảm bảo tính tìm kiếm (SEO).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-stone-100 bg-white p-10">
          <div className="flex items-center justify-end gap-6">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="h-14 rounded-full px-10 text-xs font-bold tracking-[0.2em] text-stone-400 uppercase transition-colors hover:bg-stone-50 hover:text-stone-900"
            >
              Hủy bỏ
            </Button>
            <Button
              onClick={handleSave}
              className="h-14 min-w-[220px] rounded-full bg-stone-900 px-12 text-xs font-bold tracking-[0.2em] text-white uppercase shadow-2xl transition-all hover:scale-[1.02] hover:bg-stone-800 active:scale-95"
            >
              Lưu thay đổi
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
