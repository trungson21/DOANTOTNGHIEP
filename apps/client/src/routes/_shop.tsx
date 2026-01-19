import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { QuickViewDialog } from "@/components/layout/quickview";
import { quickViewId } from "@/lib/atom/product";
import { useAtom } from "jotai";
import { CartSheet } from "@/components/layout/cart-sheet";
import { TopBar } from "@/components/layout/topbar";
import { SearchDialog } from "@/components/layout/search-dialog";
import { FloatingChat } from "@/components/layout/chat";

export const Route = createFileRoute("/_shop")({
  component: ShopLayout
});

function ShopLayout() {
  const [selectedId, setSelectedId] = useAtom(quickViewId);

  return (
    <div className="relative flex min-h-screen w-full flex-col">
      {/* 1. Header luôn hiện ở mọi trang thuộc shop */}
      <TopBar />
      <Header />

      {/* 2. Nội dung thay đổi tùy theo Route con (Home, Search, v.v.) */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* 3. Footer luôn hiện ở dưới cùng */}
      <Footer />

      {/* 4. Global Components: Đặt ở đây để gọi được từ bất cứ trang con nào */}
      <QuickViewDialog
        productId={selectedId}
        open={!!selectedId}
        onOpenChange={(open) => !open && setSelectedId(undefined)}
      />
      <FloatingChat />
      <CartSheet />
      <SearchDialog />
    </div>
  );
}
