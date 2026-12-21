import type { Metadata } from "next";
import Link from "next/link";
import { CustomerPortalLink } from "@/components/marketing/customer-portal-link";
import { MarketingPageIntro } from "@/components/marketing/marketing-page-intro";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <main className="flex-1">
      <MarketingPageIntro
        title="Contact us"
        description="For a question about your delivery, open the support center in your customer account. Have your order number handy so you can refer to the right delivery."
      >
        <CustomerPortalLink href="/portal/support">Open support center</CustomerPortalLink>
        <Link href="/#faq" className="font-medium text-[#0D6366] underline underline-offset-4 hover:text-[#0F393B] focus-visible:outline-2 focus-visible:outline-offset-4">
          Read the FAQ
        </Link>
      </MarketingPageIntro>
    </main>
  );
}
