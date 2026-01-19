"use client";

import * as React from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { createInfiniteProductDetailsQueryOptions } from "@/lib/tanstack/options/product";
import { ProductGridSection } from "@/components/shop/product/product-grid-section";
import { useNavigate } from "@tanstack/react-router";

export function FeaturedCollection() {
  const { data, status, error } = useInfiniteQuery(
    createInfiniteProductDetailsQueryOptions({
      opts: { paging: { limit: 8, page: 1 } }
    })
  );

  const flattenedItems = React.useMemo(() => {
    return data?.pages.flatMap((page) => page.items) || [];
  }, [data]);

  const navigate = useNavigate();

  return (
    <ProductGridSection
      title="Sản phẩm nổi bật"
      subtitle="Được chăm chút thủ công từ những nghệ nhân tâm huyết nhất, mang vẻ đẹp mộc mạc vào không gian sống của bạn."
      products={flattenedItems}
      status={status}
      error={error}
      limit={4}
      viewAllText="Xem tất cả bộ sưu tập"
      onViewAllClick={() => navigate({ to: "/collection" })}
    />
  );
}
