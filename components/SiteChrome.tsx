"use client";

import { usePathname } from "next/navigation";
import { Assistant } from "@/components/Assistant";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return <div className="min-h-screen bg-ivory dark:bg-[#101114]">{children}</div>;
  }

  return (
    <>
      <Header />
      <main id="main" className="flex-1 pb-20 md:pb-0">
        {children}
      </main>
      <Footer />
      <Assistant />
    </>
  );
}
