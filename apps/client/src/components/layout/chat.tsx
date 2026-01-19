"use client";

import * as React from "react";
import { X, MessageCircle, Heart, ChevronRight, Sparkles, Scissors } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { searchProduct, type ProductData } from "@/lib/axios/chat";
import { ImageWithFallback } from "@/components/image/image-with-fallback";
import { Link } from "@tanstack/react-router";

const formatVND = (amount: number) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(amount);
};

const CraftProductCard = ({ product }: { product: ProductData }) => {
  const imageUrl = React.useMemo(() => {
    try {
      const images = JSON.parse(product.image);
      return images[0];
    } catch {
      return product.thumbnail;
    }
  }, [product.image, product.thumbnail]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group overflow-hidden rounded-[1.5rem] border border-orange-100 bg-orange-50/30 p-2 shadow-sm"
    >
      <div className="relative aspect-square overflow-hidden rounded-[1.1rem]">
        <ImageWithFallback
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2 rounded-full bg-white/80 p-1.5 backdrop-blur-sm">
          <Heart className="h-3 w-3 text-orange-400" />
        </div>
      </div>
      <div className="space-y-1.5 p-2 pt-3">
        <h4 className="line-clamp-1 text-[11px] font-medium text-stone-800">{product.name}</h4>
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold text-orange-700">{formatVND(product.minPrice)}</p>
          <Link to="/product/$id" params={{ id: String(product.id) }}>
            <button className="rounded-full bg-orange-100 p-1 text-orange-700 transition-colors hover:bg-orange-200">
              <ChevronRight className="h-3 w-3" />
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export const FloatingChat = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [messages, setMessages] = React.useState<
    { role: "user" | "bot"; content?: string; product?: ProductData; timestamp: Date }[]
  >([
    {
      role: "bot",
      content: "Chào bạn! Mình có thể giúp bạn tìm món đồ thủ công nào cho hôm nay không? ✨",
      timestamp: new Date()
    }
  ]);

  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]");
      if (viewport) viewport.scrollTop = viewport.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg, timestamp: new Date() }]);
    setIsLoading(true);

    try {
      const response = await searchProduct(userMsg);
      if (response.type === "PRODUCT") {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            content: "Món đồ này được làm rất tỉ mỉ, có vẻ hợp với ý bạn nè:",
            timestamp: new Date()
          },
          { role: "bot", product: response.data, timestamp: new Date() }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            content: response.message || "Tiệm chưa có món này rồi, bạn xem thử món khác nhé?",
            timestamp: new Date()
          }
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: "Chờ tiệm một chút nhé, hệ thống đang bận xíu...",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed right-6 bottom-6 z-[100] flex flex-col items-end font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-[290px] overflow-hidden rounded-[2.5rem] border-2 border-orange-50 bg-white shadow-[0_20px_50px_rgba(120,50,0,0.1)] sm:w-[330px]"
          >
            {/* Header - Handcrafted Style */}
            <div className="flex items-center justify-between bg-orange-50/50 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 rotate-3 items-center justify-center rounded-2xl bg-orange-600 text-white shadow-inner">
                  <Scissors className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[13px] font-bold tracking-tight text-stone-800">
                    Góc Nhỏ Thủ Công
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
                    <span className="text-[10px] font-medium text-stone-400">Tiệm đang online</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full bg-stone-100 p-1.5 transition-colors hover:bg-orange-100"
              >
                <X className="h-4 w-4 text-stone-500" />
              </button>
            </div>

            <CardContent className="bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] p-0">
              <ScrollArea className="h-[350px]" ref={scrollAreaRef}>
                <div className="space-y-5 px-6 py-6">
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className={cn(
                        "flex flex-col",
                        msg.role === "user" ? "items-end" : "items-start"
                      )}
                    >
                      {msg.content && (
                        <div
                          className={cn(
                            "max-w-[85%] px-4 py-3 text-[13px] leading-relaxed shadow-sm transition-all",
                            msg.role === "user"
                              ? "rounded-[1.5rem] rounded-tr-none bg-stone-800 text-stone-50"
                              : "rounded-[1.5rem] rounded-tl-none border border-orange-100 bg-white text-stone-700"
                          )}
                        >
                          {msg.content}
                        </div>
                      )}
                      {msg.product && (
                        <div className="mt-3 w-48 sm:w-56">
                          <CraftProductCard product={msg.product} />
                        </div>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex items-center gap-2 text-[10px] font-medium text-orange-400 italic">
                      <Sparkles className="h-3 w-3 animate-bounce" /> Đang tìm trong kho vẽ...
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>

            {/* Input Area - Soft and Rounded */}
            <div className="p-5">
              <div className="relative flex items-center rounded-2xl border-2 border-orange-50 bg-orange-50/20 p-1.5 transition-all focus-within:border-orange-200">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Bạn muốn tìm gì..."
                  className="flex-1 bg-transparent px-3 py-2 text-[13px] text-stone-700 placeholder:text-stone-300 focus:outline-none"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!input.trim() || isLoading}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-600 text-white shadow-md transition-transform active:scale-95 disabled:opacity-30 disabled:grayscale"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button - Looks like a soft button or pincushion */}
      <motion.button
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-[1.5rem] shadow-[0_10px_30px_rgba(234,88,12,0.3)] transition-all duration-500",
          isOpen ? "bg-stone-800 text-white" : "bg-orange-600 text-white"
        )}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
      </motion.button>
    </div>
  );
};
