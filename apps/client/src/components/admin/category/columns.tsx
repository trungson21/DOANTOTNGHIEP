import { type ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Layers } from "lucide-react";
import type { CategoryDTO } from "@/lib/types/category";

export const createCategoryColumns = ({
  onEdit,
  onDelete
}: {
  onEdit: (c: CategoryDTO) => void;
  onDelete: (id: number) => void;
}): ColumnDef<CategoryDTO>[] => [
  {
    accessorKey: "id",
    header: "#",
    cell: ({ row }) => (
      <span className="text-[10px] font-bold text-stone-300 tabular-nums">
        {row.original.id.toString().padStart(3, "0")}
      </span>
    )
  },
  {
    accessorKey: "name",
    header: "Danh mục",
    cell: ({ row }) => {
      const name = row.original.name;
      return (
        <div className="flex items-center gap-4 py-2">
          {/* Visual Avatar: Only first letter */}
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-stone-200/50 bg-stone-100 font-serif text-base font-bold text-stone-500 shadow-sm">
            {name.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-stone-900">{name}</span>
            <span className="text-[10px] font-bold tracking-[0.1em] text-stone-400 uppercase">
              Phân loại tác phẩm
            </span>
          </div>
        </div>
      );
    }
  },
  {
    accessorKey: "description",
    header: "Mô tả chi tiết",
    cell: ({ row }) => (
      <div className="max-w-[400px]">
        <p className="line-clamp-2 text-xs leading-relaxed font-medium text-stone-500 italic">
          {row.original.description || "Chưa có mô tả cho danh mục này..."}
        </p>
      </div>
    )
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const c = row.original;
      return (
        <div className="flex justify-end gap-1 px-2">
          <Button
            size="icon"
            variant="ghost"
            className="size-9 rounded-xl text-stone-400 transition-all hover:bg-stone-900 hover:text-white hover:shadow-lg hover:shadow-stone-200"
            onClick={() => onEdit(c)}
          >
            <Pencil className="size-4 stroke-[1.5px]" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            className="size-9 rounded-xl text-stone-400 transition-all hover:bg-red-50 hover:text-red-600"
            onClick={() => {
              if (confirm(`Bạn có chắc muốn xóa danh mục "${c.name}"?`)) {
                onDelete(c.id);
              }
            }}
          >
            <Trash2 className="size-4 stroke-[1.5px]" />
          </Button>
        </div>
      );
    }
  }
];
