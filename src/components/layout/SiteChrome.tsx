"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;

  if (isAdmin) {
    return <div className="h-dvh overflow-hidden">{children}</div>;
  }

  return (
    <>
      <Header />
      <div className="relative z-0 flex flex-1 flex-col">
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </>
  );
}
