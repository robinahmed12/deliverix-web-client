import type { Metadata } from "next";
import { CustomerPortalLink } from "@/components/marketing/customer-portal-link";
import { MarketingPageIntro } from "@/components/marketing/marketing-page-intro";

export const metadata: Metadata = { title: "Track Order" };

export default function TrackOrderPage() {
  return (
    <main className="flex-1">
      <MarketingPageIntro
        title="Track your order"
        description="Open My Deliveries in your customer account to see the latest status, tracking timeline, and any available proof of delivery."
      >
        <CustomerPortalLink href="/portal/orders">Open My Deliveries</CustomerPortalLink>
      </MarketingPageIntro>
    </main>
  );
}
