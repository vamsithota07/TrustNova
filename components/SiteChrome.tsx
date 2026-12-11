"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import PreviewNav from "@/components/preview/PreviewNav";
import PageTransition from "@/components/motion/PageTransition";
import ScrollProgress from "@/components/ScrollProgress";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (["/hub", "/desk", "/website-form"].some((path) => pathname.startsWith(path))) return <>{children}</>;

  // Homepage (and its /preview copy): the scroll film page brings its own footer
  if (pathname === "/" || pathname.startsWith("/preview")) {
    return (
      <MotionProvider>
        <PreviewNav />
        {children}
        <WhatsAppButton />
      </MotionProvider>
    );
  }

  return (
    <MotionProvider>
      <div id="site-content" className="relative w-full min-w-0">
        <div className="pointer-events-none fixed inset-0 z-[1] grain-overlay opacity-40" aria-hidden />
        <ScrollProgress />
        <PreviewNav />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <WhatsAppButton />
      </div>
    </MotionProvider>
  );
}
