import type { Metadata } from "next";
import { CoreFeaturesSection } from "@/components/marketing/core-features";
import { DeliveryPricingSection } from "@/components/marketing/delivery-pricing";
import { MarketingPageIntro } from "@/components/marketing/marketing-page-intro";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <MarketingPageIntro
        title="Delivery services"
        description="Manage orders, dispatch drivers, and track each handoff. Compare delivery rates by zone and parcel weight."
      >
        <a href="#delivery-pricing" className="font-semibold text-[#0D6366] underline underline-offset-4 hover:text-[#0F393B] focus-visible:outline-2 focus-visible:outline-offset-4">
          View delivery rates
        </a>
      </MarketingPageIntro>
      <CoreFeaturesSection />
      <DeliveryPricingSection />
    </main>
  );
}
