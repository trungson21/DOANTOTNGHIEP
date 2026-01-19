"use client";

import * as React from "react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { useAppForm } from "@/components/form/hooks";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { FormBase } from "@/components/form/form-base";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { createSignupMutationOptions } from "@/lib/tanstack/options/auth";
import { cn } from "@/lib/utils";

export const registerSchema = z
  .object({
    name: z.string().min(1, "Vui lòng nhập họ tên"),
    email: z.string().email("Vui lòng nhập địa chỉ email hợp lệ"),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9]{8,15}$/, "Số điện thoại không hợp lệ"),
    plainPassword: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
    confirmPassword: z.string().min(1, "Vui lòng xác nhận mật khẩu"),
    agreeTerms: z.boolean().refine((val) => val === true, {
      message: "Bạn phải đồng ý với điều khoản sử dụng"
    })
  })
  .refine((data) => data.plainPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Mật khẩu xác nhận không khớp"
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export const RegisterForm = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const mutation = useMutation({
      ...createSignupMutationOptions(),
      onSuccess: () => {
        toast.success("Chào mừng bạn đến với Leart! Hãy đăng nhập để bắt đầu.");
        form.reset();
      }
    });

    const form = useAppForm({
      defaultValues: {
        name: "",
        email: "",
        phone: "",
        plainPassword: "",
        confirmPassword: "",
        agreeTerms: true
      } as RegisterFormData,
      validators: { onSubmit: registerSchema },
      onSubmit: async ({ value }) => mutation.mutate(value)
    });

    return (
      <div ref={ref} className={cn("mx-auto w-full max-w-xl py-8 md:py-12", className)} {...props}>
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-[0.2em] uppercase">Tạo tài khoản</h2>
          <p className="text-muted-foreground italic">
            "Nơi những giá trị thủ công bắt đầu từ sự kết nối."
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="space-y-10"
        >
          {/* Section 1: Thông tin liên hệ */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold tracking-widest uppercase opacity-50">
                01. Thông tin cá nhân
              </span>
              <Separator className="flex-1" />
            </div>

            <FieldGroup className="gap-6">
              <form.AppField name="name">
                {(field) => <field.Input label="Họ và tên*" placeholder="Nguyễn Văn A" />}
              </form.AppField>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <form.AppField name="email">
                  {(field) => <field.Input label="Email*" placeholder="art@leart.vn" />}
                </form.AppField>
                <form.AppField name="phone">
                  {(field) => <field.Input label="Số điện thoại*" placeholder="0987..." />}
                </form.AppField>
              </div>
            </FieldGroup>
          </div>

          {/* Section 2: Bảo mật */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold tracking-widest uppercase opacity-50">
                02. Bảo mật
              </span>
              <Separator className="flex-1" />
            </div>

            <FieldGroup className="gap-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <form.AppField name="plainPassword">
                  {(field) => <field.Password label="Mật khẩu*" />}
                </form.AppField>
                <form.AppField name="confirmPassword">
                  {(field) => <field.Password label="Xác nhận mật khẩu*" />}
                </form.AppField>
              </div>
            </FieldGroup>
          </div>

          {/* Section 3: Cam kết & Hoàn tất */}
          <div className="space-y-8 pt-4">
            <form.AppField name="agreeTerms">
              {(field) => (
                <div className="flex flex-col items-center justify-center space-y-3">
                  <FormBase
                    label=""
                    layout="horizontal"
                    className="items-center"
                    renderLabel={() => (
                      <span className="text-muted-foreground text-sm">
                        Tôi đồng ý với{" "}
                        <Link
                          to="/"
                          className="text-primary font-medium underline underline-offset-4"
                        >
                          Điều khoản & Chính sách
                        </Link>
                      </span>
                    )}
                  >
                    <Checkbox
                      checked={field.state.value}
                      onCheckedChange={(e) => field.handleChange(e === true)}
                      className="size-5 rounded-full" // Biến tấu tròn cho cảm giác handmade mềm mại
                    />
                  </FormBase>
                  {field.state.meta.errors.length > 0 && (
                    <p className="text-destructive text-xs italic">{field.state.meta.errors[0]}</p>
                  )}
                </div>
              )}
            </form.AppField>

            <div className="flex flex-col items-center space-y-6">
              <Button
                type="submit"
                size="lg"
                className="shadow-primary/10 h-14 w-full rounded-full text-base font-bold tracking-[0.2em] uppercase shadow-lg transition-all hover:scale-[1.02] md:w-64"
                disabled={form.state.isSubmitting}
              >
                {form.state.isSubmitting ? "Đang xử lý..." : "Đăng ký ngay"}
              </Button>

              <div className="text-center text-sm">
                <span className="text-muted-foreground">Bạn đã có tài khoản Leart? </span>
                <Link
                  to="/login"
                  className="text-primary font-bold tracking-tighter uppercase transition-opacity hover:opacity-80"
                >
                  Đăng nhập
                </Link>
              </div>
            </div>
          </div>
        </form>
      </div>
    );
  }
);

RegisterForm.displayName = "RegisterForm";
