import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Landing hero (only section implemented).
 * Deliverix Teal & Midnight palette:
 * Mint Mist #CFEAE0 · Ocean Blue #5B91A3 · Slate Navy #2F4A63
 * Midnight #131B2B · White #FFFFFF
 *
 * The rider photograph is rendered at its native 1672x941 ratio with explicit
 * intrinsic dimensions (no `fill`, no `object-cover`), so the full frame is
 * always visible and never cropped at any breakpoint.
 */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#2F4A63]/10 bg-[#CFEAE0] text-[#131B2B]">
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-12 px-6 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-x-14 lg:px-10 lg:py-20 xl:gap-x-16 xl:py-24">
        {/* Left: editorial copy */}
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#2F4A63] sm:text-[13px]">
            <span
              aria-hidden
              className="inline-block h-px w-8 shrink-0 bg-[#5B91A3]"
            />
            Delivery operations platform
          </p>

          <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.025em] text-[#131B2B] sm:text-5xl lg:text-[2.75rem] xl:text-[3.5rem]">
            From dispatch to
            <span className="block">doorstep,</span>
            <span className="block text-[#2F4A63]">under control.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-[#131B2B]/75 sm:text-lg sm:leading-8">
            Deliverix gives operations teams one clear workspace to manage
            orders, dispatch drivers, and confirm every delivery with proof
            — so nothing slips between handoffs.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <Button
              asChild
              className={cn(
                "h-12 rounded-md bg-[#2F4A63] px-7 text-[15px] font-semibold text-white shadow-none",
                "hover:bg-[#131B2B] focus-visible:ring-[#5B91A3]/40"
              )}
            >
              <Link href="/login">
                Get Started
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className={cn(
                "h-12 rounded-md border-[#2F4A63]/25 bg-white/70 px-7 text-[15px] font-semibold text-[#131B2B] shadow-none",
                "hover:border-[#2F4A63]/45 hover:bg-white hover:text-[#131B2B]"
              )}
            >
              <a href="mailto:hello@deliverix.com?subject=Book%20a%20Deliverix%20Demo">
                Book a Demo
              </a>
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#2F4A63]/15 pt-6 text-sm text-[#2F4A63]">
            {["Real-time dispatch", "Proof of delivery", "Role-based access"].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="inline-block size-1.5 rounded-full bg-[#5B91A3]"
                  />
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Right: full, uncropped rider photograph */}
        <div className="relative mx-auto w-full max-w-[760px] lg:col-span-7 lg:max-w-none">
          {/* Offset Ocean Blue backplate for quiet editorial depth on desktop */}
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full rounded-lg bg-[#5B91A3] lg:block"
          />

          <figure className="relative overflow-hidden rounded-lg border border-[#2F4A63]/15 bg-white shadow-[0_1px_2px_rgba(19,27,43,0.06),0_28px_56px_-32px_rgba(19,27,43,0.4)]">
            <div className="bg-white p-1.5">
              <Image
                src="/rider/deliverix-rider-teal.webp"
                alt="Deliverix rider in a teal uniform holding a branded parcel beside a motorcycle, with a Deliverix delivery truck behind him"
                width={1672}
                height={941}
                priority
                sizes="(min-width: 1024px) 60vw, (min-width: 768px) 720px, 100vw"
                className="block h-auto w-full rounded-[5px]"
              />
            </div>

            <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-[#5B91A3]/20 bg-white px-5 py-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F4A63]/65">
                  The last mile, done right
                </p>
                <p className="mt-1 text-sm font-medium text-[#131B2B]">
                  Professional handoff, confirmed on delivery
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2 rounded-md border border-[#5B91A3]/25 bg-[#CFEAE0] px-3 py-1.5">
                <span
                  aria-hidden
                  className="inline-block size-2 rounded-full bg-[#5B91A3]"
                />
                <span className="text-xs font-semibold tracking-wide text-[#131B2B]">
                  Delivery confirmed
                </span>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
