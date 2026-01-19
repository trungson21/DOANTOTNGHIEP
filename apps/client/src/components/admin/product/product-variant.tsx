import { Button } from "@/components/ui/button";
import { formatVnd } from "@/lib/format";
import type { ProductDetailsDTO } from "@/lib/types/product";
import { MoreHorizontal, Package } from "lucide-react";

export function VariantList({ product }: { product: ProductDetailsDTO }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <h3 className="font-serif text-2xl font-medium text-stone-900">Biến thể sản phẩm</h3>
          <p className="text-sm text-stone-500">
            Quản lý các lựa chọn về kích thước, màu sắc và SKU.
          </p>
        </div>
        <Button size="sm" className="rounded-xl bg-stone-900 text-white hover:bg-stone-800">
          Thêm biến thể
        </Button>
      </div>

      <div className="grid gap-3">
        {product.variants?.map((v) => (
          <div
            key={v.id}
            className="group flex items-center justify-between rounded-2xl border border-stone-100 bg-white p-4 transition-all hover:border-blue-200 hover:shadow-md hover:shadow-blue-500/5"
          >
            <div className="flex items-center gap-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-stone-50 text-stone-400 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600">
                <Package className="size-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-sm font-bold text-stone-900">{v.sku}</span>
                <span className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
                  Mã định danh kho
                </span>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className="text-right">
                <p className="text-[10px] font-bold text-stone-400 uppercase">Giá biến thể</p>
                <p className="font-mono font-bold text-blue-600">{formatVnd(v.price || 0)}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 rounded-lg text-stone-300 hover:text-stone-900"
              >
                <MoreHorizontal className="size-4" />
              </Button>
            </div>
          </div>
        ))}

        {(!product.variants || product.variants.length === 0) && (
          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-stone-100 py-12 text-center">
            <p className="text-sm font-medium text-stone-400 italic">
              Sản phẩm này chưa có biến thể nào.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
