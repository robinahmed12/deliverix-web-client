import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPageIntro } from "@/components/marketing/marketing-page-intro";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <main className="flex-1">
      <MarketingPageIntro
        title="About Deliverix"
        description="Deliverix connects the people behind every delivery. Operations teams manage orders, dispatchers assign drivers, and customers follow progress through to proof of delivery."
      >
        <Link href="/services" className="font-semibold text-[#0D6366] underline underline-offset-4 hover:text-[#0F393B] focus-visible:outline-2 focus-visible:outline-offset-4">
          Explore services
        </Link>
      </MarketingPageIntro>
    </main>
  );
}
