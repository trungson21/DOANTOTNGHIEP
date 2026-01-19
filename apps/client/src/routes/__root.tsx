import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/layout/theme/theme-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Toaster } from "@/components/ui/sonner";
import { createRootRoute, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Search } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

const RootLayout = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);
  return (
    <>
      <ThemeProvider defaultTheme="light" storageKey="oaklyn-ui-theme">
        <main className="bg-background text-foreground flex h-screen w-full flex-col overflow-y-scroll">
          <Outlet />
          <Toaster />
        </main>
      </ThemeProvider>
      {/* <TanStackRouterDevtools /> */}
    </>
  );
};

export default function Page404() {
  const navigate = useNavigate();

  return (
    <main className="relative flex min-h-[90vh] w-full flex-col items-center justify-center overflow-hidden px-4">
      {/* Background Decorative Elements */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
        <div className="bg-primary/5 absolute -top-[10%] -left-[10%] h-[40%] w-[40%] rounded-full blur-[120px]" />
        <div className="bg-destructive/5 absolute -right-[5%] bottom-[10%] h-[30%] w-[30%] rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl"
      >
        <Card className="border-none bg-transparent shadow-none">
          <CardContent className="flex flex-col items-center space-y-8 p-0 text-center">
            {/* Artistic 404 Header */}
            <div className="relative">
              <motion.h1
                initial={{ letterSpacing: "0.5em", opacity: 0 }}
                animate={{ letterSpacing: "0.1em", opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-primary/10 font-serif text-[120px] leading-none font-light tracking-tighter md:text-[180px]"
              >
                404
              </motion.h1>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-primary font-sans text-xs font-bold tracking-[0.4em] uppercase">
                  Page Not Found
                </p>
              </div>
            </div>

            {/* Content Section */}
            <div className="max-w-md space-y-4">
              <h2 className="text-foreground font-serif text-2xl font-medium md:text-3xl">
                Dường như bạn đã lạc vào một không gian trống.
              </h2>
              <p className="text-muted-foreground leading-relaxed font-light">
                Trang này không tồn tại hoặc đã được chuyển sang một bộ sưu tập khác. Hãy để chúng
                tôi dẫn bạn về lại nơi bắt đầu.
              </p>
            </div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col items-center gap-6 pt-6 sm:flex-row sm:justify-center"
            >
              <Button
                onClick={() => navigate({ to: "/" })}
                size="lg"
                className="h-12 rounded-full px-8 text-[11px] font-bold tracking-widest uppercase transition-transform hover:scale-105"
              >
                <ArrowLeft className="mr-2 size-4" />
                Trở về trang chủ
              </Button>

              <Button
                onClick={() => navigate({ to: "/search" })}
                variant="link"
                size="lg"
                className="text-muted-foreground hover:text-primary text-[11px] font-bold tracking-widest uppercase"
              >
                <Search className="mr-2 size-4" />
                Tìm sản phẩm khác
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Subtle Bottom Label */}
      <footer className="text-muted-foreground/40 absolute bottom-8 text-[10px] font-medium tracking-[0.3em] uppercase">
        &copy; 2026 LEART
      </footer>
    </main>
  );
}

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: Page404
});
