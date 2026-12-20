import type { Metadata } from "next";
import { HeroSection } from "@/components/marketing/hero";
import { CoreFeaturesSection } from "@/components/marketing/core-features";

export const metadata: Metadata = {
  title: "Deliverix | Delivery operations, under control",
  description:
    "Deliverix helps operations teams manage orders, dispatch drivers, and confirm every delivery with proof — from dispatch to doorstep.",
};

/**
 * Root landing page: hero + core features.
 * (The app dashboard remains at /dashboard; login at /login.)
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-[#CFEAE0]">
      <HeroSection />
      <CoreFeaturesSection />
    </main>
  );
}
