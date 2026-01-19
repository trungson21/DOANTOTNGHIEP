"use client";

import * as React from "react";
import {
  User,
  Phone,
  Mail,
  CheckCircle2,
  Ban,
  ShieldCheck,
  Calendar,
  Fingerprint,
  UserCircle,
  Hash,
  Activity,
  ArrowUpRight
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { UserDTO } from "@/lib/types/user";

interface UserViewSheetProps {
  user: UserDTO | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UserViewSheet({ user, open, onOpenChange }: UserViewSheetProps) {
  if (!user) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className={cn(
          "w-full gap-0 border-l border-stone-200 p-0 sm:max-w-xl",
          "flex flex-col bg-stone-50/95 backdrop-blur-3xl"
        )}
      >
        {/* Header Section: Editorial Look */}
        <div className="relative border-b border-stone-100 bg-white px-10 py-12">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-5 items-center rounded-full bg-stone-900 px-3 text-[9px] font-black tracking-[0.2em] text-white uppercase">
                Member Profile
              </span>
              <Badge
                variant="outline"
                className={cn(
                  "rounded-full border-2 px-4 py-0.5 text-[10px] font-black tracking-widest uppercase shadow-none",
                  user.active
                    ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                    : "border-rose-100 bg-rose-50 text-rose-600"
                )}
              >
                {user.active ? "Verified" : "Suspended"}
              </Badge>
            </div>

            <SheetHeader className="space-y-1 text-left">
              <SheetTitle className="font-serif text-5xl font-light tracking-tighter text-stone-900">
                {user.name}
              </SheetTitle>
              <SheetDescription className="flex items-center gap-2 font-mono text-xs font-medium text-stone-400">
                <Hash className="size-3" /> UID-{user.id.toString().padStart(6, "0")}
                <span className="text-stone-200">•</span>@{user.username}
              </SheetDescription>
            </SheetHeader>
          </div>
          <div className="absolute bottom-0 left-10 h-1 w-20 bg-stone-900" />
        </div>

        {/* Content Section */}
        <div className="flex-1 overflow-y-auto px-10 py-12">
          <div className="animate-in fade-in slide-in-from-right-8 space-y-12 duration-700">
            {/* Profile Avatar Card */}
            <div className="group relative flex flex-col items-center overflow-hidden rounded-[3rem] border border-stone-200 bg-white p-10 shadow-2xl shadow-stone-200/50 transition-all hover:shadow-stone-300/50">
              <div className="relative mb-6">
                <div className="absolute -inset-4 animate-[spin_20s_linear_infinite] rounded-full border border-dashed border-stone-200" />
                <div className="relative size-32 overflow-hidden rounded-full border-4 border-white shadow-xl">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="size-full object-cover" />
                  ) : (
                    <div className="flex size-full items-center justify-center bg-stone-100 text-stone-300">
                      <UserCircle className="size-16" />
                    </div>
                  )}
                </div>
                <div className="absolute right-2 -bottom-2 flex size-10 items-center justify-center rounded-full bg-stone-900 text-white shadow-lg ring-4 ring-white">
                  {user.role === "admin" ? (
                    <ShieldCheck className="size-5" />
                  ) : (
                    <Fingerprint className="size-5" />
                  )}
                </div>
              </div>

              <div className="space-y-1 text-center">
                <p className="text-[10px] leading-none font-black tracking-[0.3em] text-stone-400 uppercase">
                  {user.role} Authority
                </p>
                <h3 className="font-serif text-xl font-medium text-stone-900 italic underline decoration-stone-200 underline-offset-8">
                  {user.email}
                </h3>
              </div>
            </div>

            {/* Information Grid */}
            <section className="space-y-6">
              <h4 className="flex items-center gap-3 text-[10px] font-black tracking-[0.2em] text-stone-400 uppercase">
                <Activity className="size-3 text-stone-900" /> Thông tin định danh
              </h4>
              <div className="grid grid-cols-1 gap-8 rounded-[2.5rem] border border-stone-100 bg-white/50 p-8">
                <InfoItem
                  icon={<Mail className="size-4" />}
                  label="Primary Email"
                  value={user.email}
                  subValue="Địa chỉ nhận thông báo hệ thống"
                />
                <InfoItem
                  icon={<Phone className="size-4" />}
                  label="Secure Mobile"
                  value={user.phone || "Not Registered"}
                  subValue="Xác thực hai lớp qua SMS"
                />
                <InfoItem
                  icon={<Calendar className="size-4" />}
                  label="Member Since"
                  value="October 12, 2023" // Thay bằng data thực nếu có
                  subValue="Gia nhập cộng đồng"
                />
              </div>
            </section>

            {/* Status & Permissions */}
            <section className="space-y-4">
              <h4 className="px-2 text-[10px] font-black tracking-[0.2em] text-stone-400 uppercase">
                An ninh tài khoản
              </h4>
              <div
                className={cn(
                  "relative overflow-hidden rounded-[2rem] border-2 p-8 transition-all",
                  user.active
                    ? "border-emerald-50 bg-emerald-50/20"
                    : "border-rose-50 bg-rose-50/20"
                )}
              >
                <div className="relative z-10 flex items-start gap-5">
                  <div
                    className={cn(
                      "flex size-12 shrink-0 items-center justify-center rounded-2xl shadow-sm",
                      user.active ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
                    )}
                  >
                    {user.active ? <CheckCircle2 className="size-6" /> : <Ban className="size-6" />}
                  </div>
                  <div className="space-y-1">
                    <p
                      className={cn(
                        "text-sm font-black tracking-tight uppercase",
                        user.active ? "text-emerald-900" : "text-rose-900"
                      )}
                    >
                      {user.active ? "Full Access Granted" : "Account Suspended"}
                    </p>
                    <p className="text-xs leading-relaxed font-medium text-stone-500">
                      {user.active
                        ? "Tài khoản hiện đang ở trạng thái tốt nhất và có toàn quyền sử dụng dịch vụ."
                        : "Truy cập đã bị hạn chế do vi phạm chính sách hoặc yêu cầu từ quản trị viên."}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer: Prominent Action */}
        <div className="border-t border-stone-100 bg-white p-8">
          <Button
            onClick={() => onOpenChange(false)}
            className="group h-16 w-full rounded-full bg-stone-900 text-[11px] font-black tracking-[0.3em] text-white uppercase shadow-2xl transition-all hover:bg-stone-800 active:scale-[0.98]"
          >
            Đóng hồ sơ{" "}
            <ArrowUpRight className="ml-2 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/* Helper Component for Elegant Info Scannability */
function InfoItem({
  icon,
  label,
  value,
  subValue
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  subValue?: string;
}) {
  return (
    <div className="flex items-start gap-5">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-stone-900 text-white shadow-lg shadow-stone-100">
        {icon}
      </div>
      <div className="space-y-0.5">
        <p className="mb-1.5 text-[9px] leading-none font-black tracking-widest text-stone-300 uppercase">
          {label}
        </p>
        <p className="font-serif text-xl tracking-tight text-stone-900">{value}</p>
        {subValue && <p className="text-[10px] font-medium text-stone-400 italic">{subValue}</p>}
      </div>
    </div>
  );
}
