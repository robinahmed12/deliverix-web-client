import type { Metadata } from "next";
import { HeroSection } from "../components/marketing/hero";
import { PlatformOverviewSection } from "@/components/marketing/platform-overview";
import { CoreFeaturesSection } from "@/components/marketing/core-features";
import { HowItWorksSection } from "../components/marketing/how-it-works";
import { BuiltForEveryRoleSection } from "@/components/marketing/built-for-every-role";
import { DeliveryPricingSection } from "@/components/marketing/delivery-pricing";
import { FaqSection } from "@/components/marketing/faq";
import { MarketingShell } from "@/components/marketing/marketing-shell";

export const metadata: Metadata = {
  title: "Deliverix | Delivery operations, under control",
  description:
    "Deliverix helps operations teams manage orders, dispatch drivers, and confirm every delivery with proof — from dispatch to doorstep.",
};

/**
 * Root landing page: hero, platform overview, core features, workflow, roles, pricing, and FAQ.
 * (The app dashboard remains at /dashboard; login at /login.)
 */
export default function Home() {
  return (
    <MarketingShell>
      <main className="min-h-screen bg-[#CFEAE0]">
        <HeroSection />
        <PlatformOverviewSection />
        <CoreFeaturesSection />
        <HowItWorksSection />
        <BuiltForEveryRoleSection />
        <DeliveryPricingSection />
        <FaqSection />
      </main>
    </MarketingShell>
  );
}
