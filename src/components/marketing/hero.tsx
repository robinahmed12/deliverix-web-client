import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const inter = Inter({ subsets: ["latin"] });

export function HeroSection() {
  return (
    <section
      aria-labelledby="deliverix-hero-heading"
      className={`${inter.className} bg-(--marketing-dark-teal) text-white`}
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-12 sm:gap-12 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-10 xl:gap-16 xl:px-16 xl:py-20">
        <div>
          <h1
            id="deliverix-hero-heading"
            className="text-[clamp(2.375rem,7vw,4.625rem)] leading-[1.02] font-bold tracking-[-0.055em] lg:text-[clamp(3rem,5.4vw,5rem)]"
          >
            Every delivery.{" "}
            <span className="block">Under control.</span>
          </h1>

          <p className="mt-6 max-w-[25rem] text-base leading-relaxed text-[#B4C7CA] sm:text-lg">
            Manage orders, dispatch drivers, and track deliveries in real time
            — all from one connected platform.
          </p>

          <div className="mt-8 flex flex-col gap-3 min-[380px]:flex-row sm:mt-9">
            <Button
              asChild
              className="h-12 gap-2.5 rounded bg-[#26CFBB] px-5 font-semibold text-[#0F393B] hover:bg-[#B4C7CA] focus-visible:border-[#0F393B] focus-visible:ring-[#26CFBB]"
            >
              <Link href="/login">
                Get Started
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 gap-2.5 rounded border-[#B4C7CA] bg-transparent px-5 font-semibold text-white hover:border-[#26CFBB] hover:bg-[#0D6366] hover:text-white focus-visible:border-[#0F393B] focus-visible:ring-[#26CFBB] dark:border-[#B4C7CA] dark:bg-transparent dark:hover:border-[#26CFBB] dark:hover:bg-[#0D6366]"
            >
              <a href="#features">
                Explore Platform
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded bg-[#0D6366] sm:aspect-[3/2] lg:aspect-[6/5]">
          <Image
            src="/rider/deliverix-courier-loading-van.webp"
            alt="A courier handling a cardboard parcel at the back of a delivery van"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1440px) 687px, (min-width: 1280px) calc(55vw - 106px), (min-width: 1024px) calc(55vw - 66px), (min-width: 640px) calc(100vw - 80px), calc(100vw - 40px)"
            className="object-cover object-[65%_center]"
          />
        </div>
      </div>
    </section>
  );
}
