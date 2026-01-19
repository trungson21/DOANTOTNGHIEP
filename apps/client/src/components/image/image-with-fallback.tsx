"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  fill?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackSrc = "/placeholder.svg",
  fill,
  className,
  loading,
  ...props
}: ImageWithFallbackProps) {
  const [currentSrc, setCurrentSrc] = React.useState(src);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  return (
    <div
      className={cn(
        "bg-muted/50 relative overflow-hidden",
        fill && "absolute inset-0 h-full w-full",
        className
      )}
    >
      <img
        {...props}
        src={currentSrc || fallbackSrc}
        alt={alt || "Product image"}
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          if (currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          }
        }}
        className={cn(
          "transition-all duration-700 ease-in-out",
          fill ? "absolute inset-0 h-full w-full object-cover" : className,
          isLoaded ? "scale-100 opacity-100" : "scale-105 opacity-0",
          className
        )}
        loading={loading ?? "lazy"}
      />
    </div>
  );
}
