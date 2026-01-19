"use client";

import * as React from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

/**
 * Route dictionary for Vietnamese localization
 */
const adminItems = [
  {
    name: "Tổng quan",
    url: "/admin"
  },
  {
    name: "Sản phẩm",
    url: "/admin/product"
  },
  {
    name: "Người dùng",
    url: "/admin/user"
  },
  {
    name: "Đơn hàng",
    url: "/admin/order"
  },
  {
    name: "Danh mục",
    url: "/admin/category"
  }
];

export function AdminBreadcrumb({ className }: { className?: string }) {
  const location = useLocation();
  const path = location.pathname;

  // Filter items that match the current hierarchy
  const matchedItems = adminItems.filter((item) => {
    if (item.url === "/admin") {
      return path === "/admin" || path.startsWith("/admin/");
    }
    return path.startsWith(item.url);
  });

  return (
    <Breadcrumb className={cn("ml-2 select-none", className)}>
      <BreadcrumbList className="gap-1 sm:gap-1.5">
        {matchedItems.map((item, index) => {
          const isLast = index === matchedItems.length - 1;

          return (
            <React.Fragment key={item.url}>
              {index > 0 && (
                <BreadcrumbSeparator className="text-stone-300">
                  <ChevronRight className="size-3.5 stroke-[2px]" />
                </BreadcrumbSeparator>
              )}

              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className="font-bold tracking-tight text-stone-900">
                    {item.name}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link
                      to={item.url}
                      className="font-medium tracking-tight text-stone-400 transition-all hover:text-blue-600"
                    >
                      {item.name}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

AdminBreadcrumb.displayName = "AdminBreadcrumb";
