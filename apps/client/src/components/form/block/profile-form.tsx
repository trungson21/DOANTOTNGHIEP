"use client";

import * as React from "react";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { User, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { useAppForm } from "@/components/form/hooks";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { MeDTO } from "@/lib/types/auth";
import {
  createChangePasswordMutationOptions,
  createUpdateUserInfoMutationOptions
} from "@/lib/tanstack/options/user";

/* --- Schemas --- */
const profileInfoSchema = z.object({
  name: z.string().min(1, "Vui lòng nhập họ tên"),
  email: z.string().email("Email không hợp lệ"),
  phone: z.string().min(10, "Số điện thoại không hợp lệ")
});

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Vui lòng nhập mật khẩu hiện tại"),
    newPassword: z.string().min(6, "Mật khẩu mới phải từ 6 ký tự"),
    confirmPassword: z.string()
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"]
  });

interface ProfileFormProps {
  user: MeDTO;
}

export function ProfileForm({ user }: ProfileFormProps) {
  const updateInfoMutation = useMutation(createUpdateUserInfoMutationOptions());
  const changePasswordMutation = useMutation(createChangePasswordMutationOptions());

  const profileForm = useAppForm({
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || ""
    },
    validators: { onSubmit: profileInfoSchema },
    onSubmit: async ({ value }) => {
      try {
        await updateInfoMutation.mutateAsync(value);
        toast.success("Hồ sơ đã được cập nhật thành công.");
      } catch (error) {
        toast.error("Lỗi cập nhật thông tin.");
      }
    }
  });

  const passwordForm = useAppForm({
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
    validators: { onSubmit: changePasswordSchema },
    onSubmit: async ({ value }) => {
      try {
        await changePasswordMutation.mutateAsync({
          oldPassword: value.currentPassword,
          newPassword: value.newPassword
        });
        toast.success("Mật khẩu đã được thay đổi.");
        passwordForm.reset();
      } catch (error) {
        toast.error("Mật khẩu hiện tại không chính xác.");
      }
    }
  });

  return (
    <div className="mx-auto max-w-5xl space-y-24 py-12">
      {/* SECTION 1: DANH TÍNH */}
      <section className="grid grid-cols-1 gap-16 lg:grid-cols-3">
        <header className="space-y-4">
          <div className="text-primary flex items-center gap-3">
            <User className="size-5 stroke-[1.2]" />
            <h3 className="font-serif text-2xl font-light">Danh tính</h3>
          </div>
          <p className="text-muted-foreground text-[10px] leading-relaxed tracking-[0.15em] uppercase opacity-60">
            Cập nhật thông tin cá nhân của bạn để nhận diện thương hiệu nghệ thuật cá nhân.
          </p>
        </header>

        <div className="lg:col-span-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              profileForm.handleSubmit();
            }}
            className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2"
          >
            {/* Field Wrapper ensures layout stability even with errors */}
            <profileForm.AppField name="name">
              {(field) => (
                <div className="flex flex-col gap-2">
                  <field.Input label="Họ và tên" />
                </div>
              )}
            </profileForm.AppField>

            <profileForm.AppField name="phone">
              {(field) => (
                <div className="flex flex-col gap-2">
                  <field.Input label="Số điện thoại" />
                </div>
              )}
            </profileForm.AppField>

            <div className="md:col-span-2">
              <profileForm.AppField name="email">
                {(field) => (
                  <div className="flex flex-col gap-2">
                    <field.Input label="Địa chỉ Email" disabled />
                  </div>
                )}
              </profileForm.AppField>
            </div>

            <div className="pt-4 md:col-span-2">
              <Button
                type="submit"
                disabled={profileForm.state.isSubmitting}
                className="h-11 rounded-full px-12 text-[10px] font-bold tracking-[0.2em] uppercase transition-all hover:translate-y-[-2px] active:translate-y-0"
              >
                {profileForm.state.isSubmitting ? "Đang xử lý..." : "Lưu thay đổi"}
              </Button>
            </div>
          </form>
        </div>
      </section>

      <Separator className="bg-border/40" />

      {/* SECTION 2: BẢO MẬT */}
      <section className="grid grid-cols-1 gap-16 lg:grid-cols-3">
        <header className="space-y-4">
          <div className="text-primary flex items-center gap-3">
            <ShieldCheck className="size-5 stroke-[1.2]" />
            <h3 className="font-serif text-2xl font-light">Bảo mật</h3>
          </div>
          <p className="text-muted-foreground text-[10px] leading-relaxed tracking-[0.15em] uppercase opacity-60">
            Quản lý mật khẩu của bạn để đảm bảo an toàn cho tài khoản handmade.
          </p>
        </header>

        <div className="lg:col-span-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              passwordForm.handleSubmit();
            }}
            className="flex flex-col gap-10"
          >
            <passwordForm.AppField name="currentPassword">
              {(field) => (
                <div className="flex flex-col gap-2">
                  <field.Password label="Mật khẩu hiện tại" />
                </div>
              )}
            </passwordForm.AppField>

            <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
              <passwordForm.AppField name="newPassword">
                {(field) => (
                  <div className="flex flex-col gap-2">
                    <field.Password label="Mật khẩu mới" />
                  </div>
                )}
              </passwordForm.AppField>

              <passwordForm.AppField name="confirmPassword">
                {(field) => (
                  <div className="flex flex-col gap-2">
                    <field.Password label="Xác nhận mật khẩu" />
                  </div>
                )}
              </passwordForm.AppField>
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                variant="outline"
                disabled={passwordForm.state.isSubmitting}
                className="border-primary/20 hover:bg-primary h-11 rounded-full px-12 text-[10px] font-bold tracking-[0.2em] uppercase transition-all hover:text-white"
              >
                Cập nhật mật khẩu
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

ProfileForm.displayName = "ProfileForm";
