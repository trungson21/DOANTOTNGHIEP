"use client";

import { motion } from "motion/react";
import { createFileRoute } from "@tanstack/react-router";
import { Feather, Eye, Heart, Leaf, Quote } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header"; // Giả định đường dẫn component của bạn
import { Separator } from "@/components/ui/separator";

export const Route = createFileRoute("/about")({
  component: AboutPage
});

function AboutPage() {
  return (
    <div className="flex w-full flex-col">
      {/* 1. Header Section */}
      <PageHeader
        title="Leart Story"
        subtitle="Nơi nghệ thuật tìm thấy tâm hồn"
        breadcrumbCurrent="Về chúng tôi"
        imageSrc="/page-title/about-bg.jpg" // Thay bằng ảnh xưởng vẽ hoặc đồ thủ công
      />

      <main className="container mx-auto px-4 py-24 md:py-32">
        {/* 2. Manifesto Section */}
        <section className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <Quote className="text-primary/20 mx-auto size-10" />
            <h2 className="font-serif text-4xl leading-tight font-light italic md:text-6xl">
              Chúng tôi tin rằng cái đẹp không nằm ở sự hoàn hảo, mà ở những dấu ấn độc bản.
            </h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-lg leading-relaxed font-light">
              <span className="text-primary font-serif font-medium tracking-widest uppercase">
                Leart
              </span>{" "}
              ra đời từ niềm đam mê với những sản phẩm thủ công tinh xảo. Tên gọi của chúng tôi là
              sự kết hợp giữa <span className="italic">Learn</span> và{" "}
              <span className="italic">Art</span> — hành trình học hỏi không ngừng để chạm đến đỉnh
              cao của nghệ thuật sống.
            </p>
          </motion.div>
        </section>

        {/* 3. Image Grid (Editorial Style) */}
        <div className="my-24 grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-[2rem]"
          >
            <img
              src="/instagram/instagram-3.webp"
              alt="Artisan hands"
              className="aspect-square w-full object-cover transition-transform duration-1000 hover:scale-110"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center space-y-8 md:pl-12"
          >
            <div className="space-y-4">
              <span className="text-primary text-[10px] font-bold tracking-[0.4em] uppercase">
                Tầm nhìn của chúng tôi
              </span>
              <h3 className="font-serif text-3xl font-light">Không gian sống là một bức họa.</h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                Leart không chỉ mang đến sản phẩm, chúng tôi mang đến những mảnh ghép cảm xúc. Mỗi
                món đồ tại tiệm đều được tuyển chọn và kiểm định khắt khe về tính nghệ thuật lẫn giá
                trị sử dụng lâu bền.
              </p>
            </div>
            <Separator className="bg-primary/20 w-12" />
          </motion.div>
        </div>

        {/* 4. Core Values Section */}
        <div className="grid gap-16 md:grid-cols-3">
          {[
            {
              icon: <Feather className="size-6 stroke-[1px]" />,
              title: "Tâm hồn nghệ sĩ",
              desc: "Chúng tôi làm việc với những nghệ nhân bản địa để giữ gìn nét văn hóa thủ công tinh túy nhất."
            },
            {
              icon: <Leaf className="size-6 stroke-[1px]" />,
              title: "Chất liệu tự nhiên",
              desc: "Gỗ, đất sét, sợi tự nhiên... Leart ưu tiên những gì thuộc về đất mẹ."
            },
            {
              icon: <Heart className="size-6 stroke-[1px]" />,
              title: "Sự thấu cảm",
              desc: "Lắng nghe không gian của bạn để tư vấn những món đồ thực sự thuộc về nơi đó."
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="space-y-4 border-l border-stone-100 pl-8"
            >
              <div className="text-primary/40">{item.icon}</div>
              <h4 className="font-serif text-xl">{item.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed font-light">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </main>

      {/* 5. Call to Action Section */}
      <section className="bg-stone-50 py-24 text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-light">
            Bạn đã sẵn sàng để "Leart" thay đổi không gian sống?
          </h2>
          <button className="bg-primary mt-10 rounded-full px-10 py-4 text-[10px] font-bold tracking-[0.3em] text-white uppercase transition-all hover:scale-105 hover:shadow-xl">
            Khám phá bộ sưu tập
          </button>
        </div>
      </section>
    </div>
  );
}
