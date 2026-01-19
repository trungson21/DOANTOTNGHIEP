"use client";

import { useState, useRef } from "react";
import {
  Upload,
  X,
  Loader2,
  Image as ImageIcon,
  ImagePlus,
  Sparkles,
  Trash2,
  PlusCircle,
  Camera
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import axiosInstance from "@/lib/axios/instance";

// --- Types ---

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  required?: boolean;
  error?: string;
  className?: string;
  compact?: boolean;
}

interface MultiImageUploaderProps {
  values: string[];
  onChange: (urls: string[]) => void;
  label?: string;
  maxImages?: number;
  className?: string;
}

// --- Single Image Uploader Component ---

export function ImageUploader({
  value,
  onChange,
  label,
  required = false,
  error,
  className = "",
  compact = false
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Vui lòng chọn định dạng hình ảnh hợp lệ (.jpg, .png, .webp)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Tập tin quá lớn (Giới hạn tối đa 5MB)");
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const { data } = await axiosInstance.post("/file/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (p) => {
          const progress = p.total ? Math.round((p.loaded * 100) / p.total) : 0;
          setUploadProgress(progress);
        }
      });

      if (data.code === 200 && data.result) {
        onChange(data.result);
      } else {
        throw new Error(data.message || "Upload thất bại");
      }
    } catch (error: any) {
      console.error("Upload error:", error);
      alert(error.message || "Có lỗi xảy ra khi upload ảnh");
    } finally {
      setUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemove = () => onChange("");

  // --- Compact Version (Used for Variants/Table cells) ---
  if (compact) {
    return (
      <div className={cn("relative shrink-0", className)}>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        <div className="group relative h-28 w-28 overflow-hidden rounded-[24px] border border-stone-200 bg-white shadow-sm transition-all hover:ring-2 hover:ring-stone-900">
          {value ? (
            <>
              <img
                src={value}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                alt="Preview"
              />
              <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-stone-900/60 opacity-0 backdrop-blur-[2px] transition-opacity group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-full bg-white p-1.5 text-stone-900 shadow-xl transition-transform hover:scale-110"
                >
                  <ImagePlus className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleRemove}
                  className="rounded-full bg-red-500 p-1.5 text-white shadow-xl transition-transform hover:scale-110"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex h-full w-full flex-col items-center justify-center gap-1 text-stone-300 transition-colors hover:bg-stone-50 hover:text-stone-900"
            >
              {uploading ? (
                <div className="flex flex-col items-center">
                  <Loader2 className="size-5 animate-spin text-stone-900" />
                  <span className="mt-1 text-[8px] font-bold">{uploadProgress}%</span>
                </div>
              ) : (
                <>
                  <Camera className="size-6 stroke-[1.2px]" />
                  <span className="text-[9px] font-black tracking-tighter uppercase">Upload</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  }

  // --- Standard Version (Main Product Image) ---
  return (
    <div className={cn("space-y-4", className)}>
      {label && (
        <label className="flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-stone-400 uppercase">
          <Sparkles className="size-3" /> {label}{" "}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-[32px] border-2 border-dashed border-stone-200 bg-stone-50/50 transition-all hover:border-stone-900/20">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        {value ? (
          <div className="relative h-full w-full">
            <img src={value} className="h-full w-full object-cover" alt="Preview" />
            <div className="absolute inset-0 flex items-center justify-center gap-3 bg-stone-900/40 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
              <Button
                variant="secondary"
                size="sm"
                className="rounded-full bg-white font-bold text-stone-900"
                onClick={() => fileInputRef.current?.click()}
              >
                Cập nhật ảnh
              </Button>
              <Button
                variant="destructive"
                size="icon"
                className="rounded-full shadow-lg"
                onClick={handleRemove}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center space-y-4">
            <div className="flex size-16 items-center justify-center rounded-full bg-white shadow-xl shadow-stone-200/50 transition-transform group-hover:scale-110">
              {uploading ? (
                <Loader2 className="size-6 animate-spin text-stone-900" />
              ) : (
                <Upload className="size-6 text-stone-400" />
              )}
            </div>
            <div className="text-center">
              <p className="text-sm font-bold tracking-tight text-stone-900">
                Tải lên hình ảnh đại diện
              </p>
              <p className="text-[11px] font-medium text-stone-400">
                JPG, PNG hoặc WEBP (Tối đa 5MB)
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              className="rounded-full border-stone-200 font-bold"
              onClick={() => fileInputRef.current?.click()}
            >
              Chọn từ thiết bị
            </Button>
          </div>
        )}

        {/* Circular Progress Overlay */}
        {uploading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/90 backdrop-blur-md">
            <div className="relative flex size-20 items-center justify-center">
              <svg className="absolute size-full -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  className="text-stone-100"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray={226}
                  strokeDashoffset={226 - (226 * uploadProgress) / 100}
                  className="text-stone-900 transition-all duration-300"
                />
              </svg>
              <span className="text-xs font-black">{uploadProgress}%</span>
            </div>
            <p className="mt-4 text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">
              Đang tối ưu hóa hình ảnh...
            </p>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Hoặc dán URL hình ảnh..."
          className={cn(
            "h-11 w-full rounded-xl border border-stone-200 bg-white px-4 text-xs font-medium shadow-sm transition-all focus:border-stone-900 focus:ring-1 focus:ring-stone-900 focus:outline-none",
            error && "border-red-500"
          )}
        />
      </div>
      {error && <p className="text-[10px] font-bold text-red-500 uppercase">{error}</p>}
    </div>
  );
}

// --- Multi Image Uploader Component ---

export function MultiImageUploader({
  values,
  onChange,
  label,
  maxImages = 10,
  className
}: MultiImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [currentUpload, setCurrentUpload] = useState({ current: 0, total: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (values.length + files.length > maxImages) {
      alert(`Vượt quá giới hạn cho phép (Tối đa ${maxImages} ảnh)`);
      return;
    }

    setUploading(true);
    const uploadedUrls: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        setCurrentUpload({ current: i + 1, total: files.length });
        const file = files[i];

        if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) continue;

        const formData = new FormData();
        formData.append("file", file);

        const { data } = await axiosInstance.post("/file/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });

        if (data.code === 200 && data.result) {
          uploadedUrls.push(data.result);
        }
      }
      onChange([...values, ...uploadedUrls]);
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
      setCurrentUpload({ current: 0, total: 0 });
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemove = (index: number) => {
    onChange(values.filter((_, i) => i !== index));
  };

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between border-b border-stone-100 pb-4">
        <div className="space-y-1">
          <label className="text-[11px] font-black tracking-[0.2em] text-stone-400 uppercase">
            {label || "Bộ sưu tập hình ảnh"}
          </label>
          <p className="text-[10px] font-medium text-stone-400 italic">
            Kéo thả để sắp xếp thứ tự hiển thị
          </p>
        </div>
        <span className="font-mono text-[10px] font-bold text-stone-300">
          {values.length} / {maxImages} Slots
        </span>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {values.map((img, idx) => (
          <div
            key={idx}
            className="group relative aspect-square overflow-hidden rounded-[28px] border border-stone-100 bg-white shadow-sm ring-offset-2 transition-all hover:ring-2 hover:ring-stone-900"
          >
            <img
              src={img}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              alt={`Gallery ${idx}`}
            />
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-white/90 text-red-500 opacity-0 shadow-xl backdrop-blur-md transition-all group-hover:opacity-100 hover:scale-110"
            >
              <X className="size-4" />
            </button>
            <div className="absolute bottom-3 left-3 rounded-full bg-stone-900/80 px-2 py-0.5 text-[8px] font-bold text-white backdrop-blur-sm">
              {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
            </div>
          </div>
        ))}

        {values.length < maxImages && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-[28px] border-2 border-dashed border-stone-200 bg-stone-50/50 text-stone-300 transition-all hover:border-stone-900 hover:bg-white hover:text-stone-900"
          >
            <div className="flex size-12 items-center justify-center rounded-full bg-white shadow-sm transition-transform group-hover:scale-110">
              {uploading ? (
                <Loader2 className="size-5 animate-spin text-stone-900" />
              ) : (
                <PlusCircle className="size-6 stroke-[1.2px]" />
              )}
            </div>
            <span className="text-[10px] font-black tracking-widest uppercase">
              {uploading ? `${currentUpload.current}/${currentUpload.total}` : "Thêm ảnh"}
            </span>
          </button>
        )}
      </div>

      {values.length === 0 && !uploading && (
        <div className="flex flex-col items-center justify-center rounded-[32px] border-2 border-dashed border-stone-100 bg-stone-50/30 py-16">
          <ImageIcon className="size-12 stroke-[1px] text-stone-200" />
          <p className="mt-4 text-xs font-bold tracking-widest text-stone-400 uppercase">
            Gallery Trống
          </p>
        </div>
      )}
    </div>
  );
}
