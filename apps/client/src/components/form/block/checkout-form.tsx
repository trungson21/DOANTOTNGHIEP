"use client";

import * as React from "react";
import { z } from "zod";
import { Banknote, CreditCard } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { SelectItem } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useAppForm } from "@/components/form/hooks";
import { useVietnamLocations } from "@/hooks/use-vietnam-locations";

import type { CreateOrderRequest, PaymentMethod } from "@/lib/types/order";
import type { CartItem } from "@/lib/types/cart";
import type { ProductVariantDetailDTO } from "@/lib/types/product";
import { FormBase } from "@/components/form/form-base";

/* --- Validation Schema --- */
export const checkoutSchema = z.object({
  name: z.string().min(1, "Vui lòng nhập họ tên"),
  phone: z.string().regex(/^[0-9]{8,15}$/, "Số điện thoại không hợp lệ"),
  province: z.string().min(1, "Vui lòng chọn Tỉnh/Thành phố"),
  district: z.string().min(1, "Vui lòng chọn Quận/Huyện"),
  ward: z.string().min(1, "Vui lòng chọn Phường/Xã"),
  street: z.string().min(1, "Vui lòng nhập số nhà và tên đường"),
  note: z.string().optional().nullish(),
  paymentMethod: z.enum(["COD", "PAYOS"])
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;

interface CheckoutFormProps {
  subtotal: number;
  items: CartItem[];
  details: ProductVariantDetailDTO[];
  onSubmit: (payload: CreateOrderRequest) => void;
  isPending: boolean;
}

/**
 * A wrapper to reserve space for error messages,
 * preventing layout shift when validation triggers.
 */
function FormFieldWrapper({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col space-y-1 pb-6">{children}</div>;
}

export function CheckoutForm({ subtotal, items, onSubmit, isPending }: CheckoutFormProps) {
  const {
    provinces,
    districts,
    wards,
    handleProvinceChange,
    handleDistrictChange,
    selectedProvince,
    selectedDistrict
  } = useVietnamLocations();

  const form = useAppForm({
    defaultValues: {
      name: "",
      phone: "",
      province: "",
      district: "",
      ward: "",
      street: "",
      note: "",
      paymentMethod: "COD"
    } as CheckoutFormData,
    validators: { onSubmit: checkoutSchema },
    onSubmit: async ({ value }) => {
      if (items.length === 0) {
        toast.error("Giỏ hàng của bạn đang trống");
        return;
      }
      const fullAddressString = `${value.name} | ${value.phone} | ${value.street}, ${value.ward}, ${value.district}, ${value.province}`;
      onSubmit({
        paymentReturnUrl: window.location.origin,
        address: fullAddressString,
        note: value.note,
        paymentMethod: value.paymentMethod,
        totalAmount: subtotal,
        discountAmount: 0,
        finalAmount: subtotal,
        items: items.map((i) => ({ productVariantId: i.variantId, quantity: i.quantity }))
      } as CreateOrderRequest);
    }
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="space-y-20"
    >
      {/* Section 1: Thông tin cá nhân */}
      <section className="space-y-10">
        <header className="flex items-center gap-4">
          <span className="text-primary/20 font-serif text-3xl italic">01</span>
          <h2 className="font-serif text-2xl font-light tracking-tight">Người nhận tác phẩm</h2>
        </header>

        <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
          <form.AppField name="name">
            {(field) => (
              <FormFieldWrapper>
                <field.Input label="Họ và tên" placeholder="Danh tính người nhận..." />
              </FormFieldWrapper>
            )}
          </form.AppField>

          <form.AppField name="phone">
            {(field) => (
              <FormFieldWrapper>
                <field.Input label="Số điện thoại" placeholder="Để Leart liên hệ..." />
              </FormFieldWrapper>
            )}
          </form.AppField>
        </div>
      </section>

      {/* Section 2: Địa chỉ giao hàng */}
      <section className="space-y-10">
        <header className="flex items-center gap-4">
          <span className="text-primary/20 font-serif text-3xl italic">02</span>
          <h2 className="font-serif text-2xl font-light tracking-tight">Điểm đến của nghệ thuật</h2>
        </header>

        <div className="grid grid-cols-1 gap-x-8 md:grid-cols-3">
          <form.AppField name="province">
            {(field) => (
              <FormFieldWrapper>
                <field.Select
                  label="Tỉnh / Thành phố"
                  onValueChange={(val) => {
                    const item = provinces.find((p) => p.name === val);
                    if (item) handleProvinceChange(item.code.toString());
                    form.setFieldValue("district", "");
                    form.setFieldValue("ward", "");
                  }}
                >
                  {provinces.map((p) => (
                    <SelectItem key={p.code} value={p.name}>
                      {p.name}
                    </SelectItem>
                  ))}
                </field.Select>
              </FormFieldWrapper>
            )}
          </form.AppField>

          <form.AppField name="district">
            {(field) => (
              <FormFieldWrapper>
                <field.Select
                  label="Quận / Huyện"
                  disabled={!selectedProvince}
                  onValueChange={(val) => {
                    const item = districts.find((d) => d.name === val);
                    if (item) handleDistrictChange(item.code.toString());
                    form.setFieldValue("ward", "");
                  }}
                >
                  {districts.map((d) => (
                    <SelectItem key={d.code} value={d.name}>
                      {d.name}
                    </SelectItem>
                  ))}
                </field.Select>
              </FormFieldWrapper>
            )}
          </form.AppField>

          <form.AppField name="ward">
            {(field) => (
              <FormFieldWrapper>
                <field.Select label="Phường / Xã" disabled={!selectedDistrict}>
                  {wards.map((w) => (
                    <SelectItem key={w.code} value={w.name}>
                      {w.name}
                    </SelectItem>
                  ))}
                </field.Select>
              </FormFieldWrapper>
            )}
          </form.AppField>

          <div className="md:col-span-3">
            <form.AppField name="street">
              {(field) => (
                <FormFieldWrapper>
                  <field.Input label="Số nhà, tên đường" placeholder="Địa chỉ chi tiết..." />
                </FormFieldWrapper>
              )}
            </form.AppField>
          </div>
        </div>
      </section>

      {/* Section 3: Thanh toán */}
      <section className="space-y-10">
        <header className="flex items-center gap-4">
          <span className="text-primary/20 font-serif text-3xl italic">03</span>
          <h2 className="font-serif text-2xl font-light tracking-tight">Hình thức trao đổi</h2>
        </header>

        <form.AppField name="paymentMethod">
          {(field) => (
            <div className="space-y-4">
              <FormBase label="">
                <RadioGroup
                  value={field.state.value}
                  onValueChange={(val) => field.handleChange(val as PaymentMethod)}
                  className="grid grid-cols-1 gap-6 md:grid-cols-2"
                >
                  <PaymentOption
                    value="COD"
                    label="Tiền mặt (COD)"
                    description="Thanh toán khi tác phẩm chạm tay bạn."
                    icon={<Banknote className="size-5 stroke-[1px]" />}
                  />
                  <PaymentOption
                    value="PAYOS"
                    label="Chuyển khoản"
                    description="Giao dịch trực tuyến nhanh chóng & bảo mật."
                    icon={<CreditCard className="size-5 stroke-[1px]" />}
                  />
                </RadioGroup>
              </FormBase>
            </div>
          )}
        </form.AppField>
      </section>

      {/* Ghi chú */}
      <section className="pt-4">
        <form.AppField name="note">
          {(field) => (
            <FormFieldWrapper>
              <field.Textarea
                label="Lời nhắn gửi đến Leart"
                placeholder="Ghi chú về đóng gói hoặc thời gian nhận hàng..."
              />
            </FormFieldWrapper>
          )}
        </form.AppField>
      </section>

      <Button
        type="submit"
        disabled={isPending}
        className="h-16 w-full rounded-full text-[10px] font-bold tracking-[0.4em] text-white uppercase transition-all hover:scale-[1.01] active:scale-[0.99]"
      >
        {isPending ? "Đang xử lý giao dịch..." : "Xác nhận & Đặt hàng"}
      </Button>
    </form>
  );
}

function PaymentOption({
  value,
  label,
  description,
  icon
}: {
  value: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="relative">
      <RadioGroupItem value={value} id={value} className="peer sr-only" />
      <label
        htmlFor={value}
        className="peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/[0.02] border-border bg-background hover:border-primary/50 flex cursor-pointer flex-col gap-5 rounded-[2rem] border p-8 transition-all"
      >
        <div className="peer-data-[state=checked]:bg-primary flex size-12 items-center justify-center rounded-full bg-stone-50 text-stone-400 transition-colors peer-data-[state=checked]:text-white">
          {icon}
        </div>
        <div className="space-y-1">
          <p className="text-[11px] font-bold tracking-widest uppercase">{label}</p>
          <p className="text-muted-foreground text-[11px] leading-relaxed font-light">
            {description}
          </p>
        </div>
      </label>
    </div>
  );
}

CheckoutForm.displayName = "CheckoutForm";
