import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { MarketingFooter } from "./marketing-footer";
import { MarketingNavbar } from "./marketing-navbar";

const inter = Inter({ subsets: ["latin"] });

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${inter.className} flex min-h-screen flex-col bg-white text-(--marketing-dark-teal) [--marketing-dark-teal:#0F393B] [--marketing-header-height:4.5rem] sm:[--marketing-header-height:5rem] [&_section[id]]:scroll-mt-(--marketing-header-height)`}>
      <MarketingNavbar />
      {children}
      <MarketingFooter />
    </div>
  );
}
