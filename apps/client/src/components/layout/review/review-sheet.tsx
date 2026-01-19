"use client";

import * as React from "react";
import { Star, Loader2, Feather } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { createProductReviewMutationOptions } from "@/lib/tanstack/options/review";
import { meQueryOptions } from "@/lib/tanstack/options/auth";
import type { OrderItemDTO } from "@/lib/types/order";

/* ---------------- Schema ---------------- */
const reviewSchema = z.object({
  reviews: z.array(
    z.object({
      orderItemId: z.number(),
      rating: z.number().min(1).max(5),
      comment: z.string().min(1, "Vui lòng nhập nhận xét").max(1000)
    })
  )
});

type FormValues = z.infer<typeof reviewSchema>;

interface ReviewSheetProps {
  items: OrderItemDTO[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReviewSubmitted?: () => void;
  orderId: number;
}

export function ReviewSheet({
  items,
  open,
  onOpenChange,
  onReviewSubmitted,
  orderId
}: ReviewSheetProps) {
  const queryClient = useQueryClient();
  const createMutation = useMutation(createProductReviewMutationOptions());
  const { data: me } = useQuery(meQueryOptions);

  const form = useForm({
    defaultValues: {
      reviews: items.map((item) => ({
        orderItemId: item.id,
        rating: 5,
        comment: ""
      })) 
    },
    validators: {
      onChange: reviewSchema
    },
    onSubmit: async ({ value }) => {
      try {
        await Promise.all(
          value.reviews.map((review) => {
            const item = items.find((i) => i.id === review.orderItemId);
            if (!item) return Promise.resolve();

            return createMutation.mutateAsync({
              userId: me?.id,
              orderId,
              orderItemId: item.id,
              productId: item.productId,
              productVariantId: item.productVariantId,
              rating: review.rating,
              comment: review.comment,
              files: null
            });
          })
        );

        onReviewSubmitted?.();
        setTimeout(() => onOpenChange(false), 400);
      } catch {
        
      }
    }
  });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex h-screen w-full flex-col border-l-0 bg-[#faf9f6] p-0 sm:max-w-md"
      >
        {/* -------- Header giữ nguyên style -------- */}
        <SheetHeader className="border-b border-stone-100 bg-white p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary/5 p-2">
              <Feather className="size-4 text-primary" />
            </div>
            <SheetTitle className="font-serif text-2xl font-light">
              Lời hồi đáp
            </SheetTitle>
          </div>
          <p className="mt-2 text-[10px] uppercase tracking-wider text-stone-400">
            Chia sẻ trải nghiệm nghệ thuật của bạn
          </p>
        </SheetHeader>

        {/* -------- Content -------- */}
        <div className="flex-1 space-y-12 overflow-y-auto p-6">
          {items.map((item, index) => (
            <div key={item.id} className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="font-serif text-2xl italic text-stone-300">
                  0{index + 1}
                </span>
                <div className="h-px flex-1 bg-stone-200" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-stone-400">
                  Sản phẩm
                </span>
              </div>

              <div className="space-y-6 rounded-3xl border border-stone-100 bg-white p-6 shadow-sm">
                {/* Product info */}
                <div className="flex gap-4">
                  <div className="size-12 overflow-hidden rounded-xl border border-stone-100 bg-stone-50">
                    <img
                      src={item.productVariantImage}
                      className="size-full object-cover"
                    />
                  </div>
                  <p className="self-center font-serif text-sm">
                    {item.productName}
                  </p>
                </div>

                {/* Rating */}
                <form.Field name={`reviews[${index}].rating`}>
                  {(field) => (
                    <div className="space-y-2">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-stone-400">
                        Mức độ hài lòng
                      </p>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => field.handleChange(s)}
                          >
                            <Star
                              className={cn(
                                "size-5 transition-all",
                                s <= field.state.value
                                  ? "fill-primary text-primary"
                                  : "text-stone-200"
                              )}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </form.Field>

                {/* Comment */}
                <form.Field name={`reviews[${index}].comment`}>
                  {(field) => (
                    <div className="space-y-2">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-stone-400">
                        Cảm nhận của bạn
                      </p>
                      <Textarea
                        placeholder="Hãy kể cho chúng tôi nghe..."
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) =>
                          field.handleChange(e.target.value)
                        }
                        className="min-h-[120px] rounded-2xl border-none bg-stone-50 text-sm italic focus-visible:ring-1 focus-visible:ring-primary/20"
                      />
                    </div>
                  )}
                </form.Field>
              </div>
            </div>
          ))}
        </div>

        {/* -------- Submit -------- */}
        <div className="border-t border-stone-100 bg-white/50 p-8 backdrop-blur-md">
          <form.Subscribe
            selector={(s) => [s.canSubmit, s.isSubmitting]}
          >
            {([canSubmit, isSubmitting]) => (
              <Button
                onClick={() => form.handleSubmit()}
                disabled={!canSubmit || isSubmitting}
                className="h-14 w-full rounded-full bg-primary text-[10px] font-bold uppercase tracking-[0.3em] shadow-xl transition-transform hover:scale-[1.02]"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  "Gửi lời hồi đáp"
                )}
              </Button>
            )}
          </form.Subscribe>
        </div>
      </SheetContent>
    </Sheet>
  );
}
