"use client";

import { motion } from "motion/react";

export function BrandPhilosophy() {
  return (
    <section className="bg-primary/5 py-32 md:py-48">
      <div className="container px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-5xl leading-tight md:text-7xl">
              Vẻ đẹp của sự <br />
              <span className="text-primary/60 font-serif italic">không hoàn hảo.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground font-sans text-lg leading-relaxed">
              Tại Leart, chúng tôi tin rằng mỗi dấu vết của nghệ nhân trên đất sét, mỗi đường vân gỗ
              không đồng nhất đều kể một câu chuyện riêng. Chúng tôi không tạo ra những sản phẩm
              công nghiệp; chúng tôi tạo ra những người bạn đồng hành trong không gian sống của bạn.
            </p>
            <div className="pt-4">
              <span className="border-primary/20 border-b pb-2 font-serif text-xl italic">
                Chế tác từ tâm hồn, gửi gắm trong từng chi tiết.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
