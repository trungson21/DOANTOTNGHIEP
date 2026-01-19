"use client";

import { Instagram } from "lucide-react";
import { motion } from "motion/react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const INSTA_IMAGES = [
  "/instagram/instagram-1.webp",
  "/instagram/instagram-2.webp",
  "/instagram/instagram-3.webp",
  "/instagram/instagram-4.webp"
];

export function InstagramFeed() {
  return (
    <section className="py-24">
      <div className="container mb-12 px-6 text-center md:px-12">
        <span className="text-primary/40 font-sans text-[10px] font-bold tracking-[0.3em] uppercase">
          Kết nối cùng chúng tôi
        </span>
        <h2 className="mt-4 text-4xl font-light">@Leart.Handmade</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 px-4 md:grid-cols-4">
        {INSTA_IMAGES.map((src, index) => (
          <motion.a
            key={index}
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl"
          >
            <AspectRatio ratio={1}>
              <img
                src={src}
                alt={`Instagram ${index + 1}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="bg-primary/20 absolute inset-0 flex items-center justify-center opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <Instagram className="size-8 stroke-[1.5] text-white" />
              </div>
            </AspectRatio>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
