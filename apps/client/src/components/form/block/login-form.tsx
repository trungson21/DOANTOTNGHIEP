"use client";

import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { useAppForm } from "@/components/form/hooks";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { useAuthStore } from "@/lib/stores/auth";
import { createLoginMutationOptions } from "@/lib/tanstack/options/auth";
import type { LoginApiRequest } from "@/lib/types/auth";
import { cn } from "@/lib/utils";

const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "Vui lòng nhập email hoặc số điện thoại")
    .refine(
      (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^[0-9]{8,15}$/.test(v),
      "Email hoặc số điện thoại không hợp lệ"
    ),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
  rememberMe: z.boolean().optional().default(true)
});

type LoginFormData = z.infer<typeof loginSchema>;

const isEmail = (v: string) => v.includes("@");

export const LoginForm = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const navigate = useNavigate();
    const setAuth = useAuthStore((s) => s.set);

    const loginMutation = useMutation({
      ...createLoginMutationOptions(),
      onSuccess: (data) => {
        setAuth({ accessToken: data.token, refreshToken: null });
        toast.success("Chào mừng bạn quay trở lại!");
        form.reset();
        navigate({ to: "/" });
      },
      onError: (error: any) => {
        toast.error(error?.message || "Thông tin đăng nhập không chính xác.");
      }
    });

    const form = useAppForm({
      defaultValues: {
        identifier: "",
        password: "",
        rememberMe: true
      } as LoginFormData,
      validators: {
        onSubmit: loginSchema
      },
      onSubmit: async ({ value }) => {
        const payload: LoginApiRequest = isEmail(value.identifier)
          ? { email: value.identifier, plainPassword: value.password }
          : { phone: value.identifier, plainPassword: value.password };

        loginMutation.mutate(payload);
      }
    });

    return (
      <div ref={ref} className={cn("mx-auto w-full max-w-[400px] py-12", className)} {...props}>
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-[0.15em] uppercase">Đăng nhập</h2>
          <p className="text-muted-foreground text-sm italic">Cửa hàng thủ công Leart</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="space-y-8"
        >
          <FieldGroup className="gap-5">
            <form.AppField name="identifier">
              {(field) => (
                <field.Input
                  label="Tài khoản*"
                  placeholder="Email hoặc số điện thoại"
                  autoComplete="username"
                  className="h-12"
                />
              )}
            </form.AppField>

            <div className="space-y-1">
              <form.AppField name="password">
                {(field) => (
                  <field.Password
                    label="Mật khẩu*"
                    autoComplete="current-password"
                    className="h-12"
                  />
                )}
              </form.AppField>
              <div className="flex justify-end">
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-primary text-xs font-medium underline underline-offset-4 transition-colors"
                >
                  Quên mật khẩu?
                </Link>
              </div>
            </div>

            <form.AppField name="rememberMe">
              {(field) => <field.Checkbox label="Duy trì đăng nhập trên thiết bị này" />}
            </form.AppField>
          </FieldGroup>

          <Button
            type="submit"
            size="lg"
            className="h-13 w-full rounded-full font-bold tracking-widest uppercase transition-all hover:scale-[1.01] active:scale-[0.98]"
            disabled={form.state.isSubmitting || loginMutation.isPending}
          >
            {form.state.isSubmitting || loginMutation.isPending ? "Đang xác thực..." : "Đăng nhập"}
          </Button>
        </form>

        <div className="mt-12 space-y-6 text-center">
          <div className="flex items-center gap-4">
            <Separator className="flex-1" />
            <span className="text-muted-foreground/60 text-[10px] font-bold tracking-[0.2em] uppercase">
              Bạn chưa có tài khoản?
            </span>
            <Separator className="flex-1" />
          </div>

          <p className="text-muted-foreground px-4 text-sm leading-relaxed">
            Tham gia cùng chúng tôi để khám phá những sản phẩm nghệ thuật độc bản.
          </p>

          <Button
            asChild
            variant="outline"
            className="hover:bg-primary hover:text-primary-foreground h-12 w-full rounded-full border-2 font-bold tracking-widest uppercase transition-colors"
          >
            <Link to="/register">Tạo tài khoản mới</Link>
          </Button>
        </div>
      </div>
    );
  }
);

LoginForm.displayName = "LoginForm";
