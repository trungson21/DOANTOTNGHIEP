import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { User, Package, Heart, LayoutDashboard, LogOut } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { cn } from "@/lib/utils";
import { meQueryOptions } from "@/lib/tanstack/options/auth";
import { useQuery } from "@tanstack/react-query";

export const Route = createFileRoute("/_shop/_p")({
  component: ProfileLayout
});

function ProfileLayout() {
  const { data: me } = useQuery(meQueryOptions);
  return (
    <div className="bg-background min-h-screen">
      <PageHeader
        title="Tài khoản"
        subtitle="Quản lý không gian cá nhân của bạn"
        breadcrumbCurrent="Hồ sơ"
        imageSrc="/slide/slide-2-3.webp"
      />

      <div className="container mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative -mt-12"
        >
          {/* Navigation dạng Capsule dùng Link thay vì TabsTrigger */}
          <div className="mb-12 flex justify-center">
            <nav className="bg-background/80 flex h-14 items-center rounded-full border p-1 shadow-2xl backdrop-blur-md">
              <ProfileNavLink to="/profile" icon={<User className="size-4" />} label="Thông tin" />
              <ProfileNavLink to="/orders" icon={<Package className="size-4" />} label="Đơn hàng" />
            
              <ProfileNavLink
                to="/wishlist"
                icon={<Heart className="size-4" />}
                label="Yêu thích"
              />
              
              {me?.role === "admin" && (
                <ProfileNavLink
                  to="/admin"
                  icon={<LayoutDashboard className="size-4" />}
                  label="Quản trị"
                />
              )}
                <ProfileNavLink
                to="/logout"
                icon={<LogOut className="size-4" />}
                label="Đăng xuất"
              />
            </nav>
          </div>

          {/* Các trang con (Profile, Orders, Wishlist) sẽ render tại đây */}
          <div className="mx-auto max-w-4xl">
            <Outlet />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ProfileNavLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      activeProps={{ className: "bg-primary text-primary-foreground" }}
      inactiveProps={{ className: "hover:bg-accent text-muted-foreground" }}
      className={cn(
        "flex h-full items-center gap-2 rounded-full px-6 transition-all",
        "text-[10px] font-bold tracking-widest uppercase"
      )}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
}
