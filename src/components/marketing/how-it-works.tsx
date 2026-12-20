"use client";

import { useEffect, useRef } from "react";
import {
  ArrowRight,
  Camera,
  Check,
  MapPin,
  Package,
  PenLine,
  User,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Shared editorial copy                                               */
/* ------------------------------------------------------------------ */

function StepCopy({
  step,
  kicker,
  title,
  description,
  points,
}: {
  step: string;
  kicker: string;
  title: string;
  description: string;
  points: string[];
}) {
  return (
    <div>
      <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F4A63]">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[#2F4A63]/25 bg-white font-mono text-[10px] tracking-normal text-[#2F4A63] lg:hidden">
          {step}
        </span>
        <span aria-hidden className="inline-block h-px w-6 shrink-0 bg-[#5B91A3]" />
        {kicker}
      </div>

      <h3 className="mt-5 text-[1.8rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[#131B2B] sm:text-[2.1rem]">
        {title}
      </h3>

      <p className="mt-4 text-[15px] leading-7 text-[#131B2B]/70 sm:text-base">
        {description}
      </p>

      <ul className="mt-7 space-y-3.5">
        {points.map((point) => (
          <li key={point} className="flex gap-3">
            <span
              aria-hidden
              className="mt-[11px] h-px w-4 shrink-0 bg-[#5B91A3]"
            />
            <span className="text-sm leading-6 text-[#2F4A63]">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 01 — Create a Delivery visual                                       */
/* ------------------------------------------------------------------ */

function CreateDeliveryVisual() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-lg bg-[#5B91A3] lg:block"
      />

      <div className="relative overflow-hidden rounded-lg border border-[#2F4A63]/15 bg-white shadow-[0_28px_56px_-34px_rgba(19,27,43,0.35)]">
        <div className="flex items-center justify-between gap-3 border-b border-[#2F4A63]/10 px-4 py-3 sm:px-5">
          <span className="flex items-center gap-2 text-xs font-semibold text-[#131B2B]">
            <Package className="size-3.5 text-[#5B91A3]" aria-hidden="true" />
            New delivery
          </span>
          <span className="font-mono text-[10px] text-[#2F4A63]/55">
            Draft · auto-saved
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="rounded-[6px] border border-[#2F4A63]/12 px-3.5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2F4A63]/55">
              Customer
            </p>
            <p className="mt-1 text-[13px] font-medium text-[#131B2B]">
              Northwind Retail · Account #C-1042
            </p>
          </div>

          {/* Route fields */}
          <div className="mt-3 rounded-[6px] border border-[#2F4A63]/12 p-3.5">
            <div className="relative space-y-4 pl-5">
              <span
                aria-hidden
                className="absolute left-[5px] top-2 h-[calc(100%-16px)] border-l border-dashed border-[#5B91A3]/60"
              />
              <div className="relative">
                <span
                  aria-hidden
                  className="absolute -left-5 top-1 size-2.5 rounded-full border-2 border-[#5B91A3] bg-white"
                />
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#2F4A63]/55">
                  Pickup
                </p>
                <p className="mt-0.5 text-[13px] font-medium text-[#131B2B]">
                  Warehouse 04 · Dock B
                </p>
              </div>
              <div className="relative">
                <span
                  aria-hidden
                  className="absolute -left-5 top-1 size-2.5 rounded-full bg-[#2F4A63]"
                />
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#2F4A63]/55">
                  Drop-off
                </p>
                <p className="mt-0.5 text-[13px] font-medium text-[#131B2B]">
                  18 Cedar Lane, Apt 3
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[6px] border border-[#2F4A63]/12 px-3.5 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2F4A63]/55">
                Parcel
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <span className="rounded border border-[#5B91A3]/25 bg-[#CFEAE0]/55 px-2 py-0.5 text-[10px] font-medium text-[#2F4A63]">
                  2 parcels
                </span>
                <span className="rounded border border-[#5B91A3]/25 bg-[#CFEAE0]/55 px-2 py-0.5 text-[10px] font-medium text-[#2F4A63]">
                  Fragile
                </span>
              </div>
            </div>
            <div className="rounded-[6px] border border-[#2F4A63]/12 px-3.5 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2F4A63]/55">
                Window
              </p>
              <p className="mt-1 text-[13px] font-medium text-[#131B2B]">
                Today · 2:00 – 4:00 PM
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#2F4A63]/10 pt-4">
            <span className="flex items-center gap-2 text-[11px] text-[#2F4A63]/70">
              <span
                aria-hidden
                className="inline-block size-1.5 rounded-full bg-[#5B91A3]"
              />
              Ready for dispatch
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#2F4A63] px-3 py-2 text-[11px] font-semibold text-white">
              Create delivery
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — Smart Rider Assignment visual                                  */
/* ------------------------------------------------------------------ */

const RIDERS = [
  {
    initials: "AR",
    name: "Amara R.",
    meta: "Scooter · 2.1 km · load 1/3",
    score: 96,
    best: true,
  },
  {
    initials: "JK",
    name: "Jonas K.",
    meta: "Bike · 3.4 km · load 2/3",
    score: 81,
  },
  {
    initials: "PS",
    name: "Priya S.",
    meta: "Scooter · 4.0 km · load 1/3",
    score: 74,
  },
];

function AssignmentVisual() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-[#2F4A63]/40 bg-[#131B2B] text-white shadow-[0_28px_56px_-34px_rgba(19,27,43,0.55)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5">
        <span className="flex items-center gap-2 text-xs font-semibold text-white">
          <span
            aria-hidden
            className="inline-block size-2 rounded-full bg-[#5B91A3]"
          />
          Assignment engine
        </span>
        <span className="rounded border border-[#5B91A3]/30 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#CFEAE0]/70">
          3 eligible
        </span>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-[0.82fr_1.18fr] sm:p-5">
        {/* Zone diagram */}
        <div className="rounded-md border border-[#5B91A3]/20 bg-[#2F4A63]/15 p-3">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#CFEAE0]/50">
            <span>Zone North</span>
            <span>2.1 km</span>
          </div>

          <svg
            viewBox="0 0 200 170"
            role="img"
            aria-label="Zone diagram showing nearby riders around an order pin"
            className="mx-auto mt-1 block w-full max-w-[220px]"
          >
            {/* Zone rings */}
            <circle
              cx="100"
              cy="86"
              r="26"
              fill="none"
              stroke="#5B91A3"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <circle
              cx="100"
              cy="86"
              r="52"
              fill="none"
              stroke="#5B91A3"
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeDasharray="4 5"
            />
            <circle
              cx="100"
              cy="86"
              r="78"
              fill="none"
              stroke="#5B91A3"
              strokeOpacity="0.14"
              strokeWidth="1"
            />

            {/* Links from order pin to riders */}
            <path
              d="M 100 86 L 58 58 M 100 86 L 144 46 M 100 86 L 154 118"
              stroke="#5B91A3"
              strokeOpacity="0.28"
              strokeWidth="1"
            />

            {/* Rider nodes */}
            <circle cx="58" cy="58" r="5" fill="#CFEAE0" />
            <circle cx="144" cy="46" r="4" fill="#5B91A3" />
            <circle cx="154" cy="118" r="4" fill="#5B91A3" />
            <circle cx="154" cy="118" r="7" fill="none" stroke="#5B91A3" strokeOpacity="0.35" />

            {/* Order pin */}
            <circle
              cx="100"
              cy="86"
              r="10"
              fill="#5B91A3"
              className="deliverix-ping"
            />
            <circle
              cx="100"
              cy="86"
              r="9"
              fill="#CFEAE0"
              stroke="#131B2B"
              strokeWidth="3"
            />
            <circle cx="100" cy="86" r="3" fill="#2F4A63" />
          </svg>

          <p className="mt-1 text-[10px] leading-4 text-[#CFEAE0]/55">
            Order pin with the nearest available riders in the zone.
          </p>
        </div>

        {/* Candidate ranking */}
        <div className="min-w-0">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#CFEAE0]/50">
            <span>Candidate ranking</span>
            <span>Match</span>
          </div>

          <div className="mt-2.5 space-y-2">
            {RIDERS.map((rider) => (
              <div
                key={rider.initials}
                className={`rounded-md border p-2.5 ${
                  rider.best
                    ? "border-[#5B91A3]/45 bg-[#CFEAE0]/[0.08]"
                    : "border-white/10 opacity-60"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                      rider.best
                        ? "bg-[#CFEAE0] text-[#131B2B]"
                        : "bg-[#2F4A63] text-white"
                    }`}
                  >
                    {rider.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-[12px] font-semibold text-white">
                        {rider.name}
                      </p>
                      {rider.best && (
                        <span className="shrink-0 rounded-full bg-[#CFEAE0] px-1.5 py-0.5 text-[9px] font-semibold text-[#131B2B]">
                          Best match
                        </span>
                      )}
                    </div>
                    <p className="truncate text-[10px] text-[#CFEAE0]/55">
                      {rider.meta}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold tabular-nums text-[#CFEAE0]">
                    {rider.score}%
                  </span>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full ${
                      rider.best ? "bg-[#5B91A3]" : "bg-[#2F4A63]"
                    }`}
                    style={{ width: `${rider.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-[10px] text-[#CFEAE0]/55 sm:px-5">
        <span>Ranked by distance, load &amp; zone fit</span>
        <span className="font-medium text-[#CFEAE0]/80">
          Offer sent · expires 01:42
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — Real-Time Tracking visual                                      */
/* ------------------------------------------------------------------ */

const TRACKING_STEPS = [
  { label: "Created", state: "done" },
  { label: "Picked up", state: "done" },
  { label: "On the way", state: "current" },
  { label: "Delivered", state: "next" },
] as const;

function TrackingStepVisual() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-[#2F4A63]/15 bg-white shadow-[0_28px_56px_-34px_rgba(19,27,43,0.35)]">
      <div className="flex items-center justify-between gap-3 border-b border-[#2F4A63]/10 px-4 py-3 sm:px-5">
        <span className="flex items-center gap-2 text-xs font-semibold text-[#131B2B]">
          <MapPin className="size-3.5 text-[#5B91A3]" aria-hidden="true" />
          Live tracking
        </span>
        <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#2F4A63]/60">
          <span className="relative flex size-1.5">
            <span className="deliverix-ping absolute inline-flex size-full rounded-full bg-[#5B91A3]" />
            <span className="relative inline-flex size-1.5 rounded-full bg-[#5B91A3]" />
          </span>
          Updated 12s ago
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-medium text-[#2F4A63]/55">
              #DX-2481
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-[#131B2B]">
              Out for delivery
            </p>
            <p className="mt-1 text-[12px] text-[#2F4A63]/70">
              Arriving today, 4:30 PM · 2 stops away
            </p>
          </div>
          <span className="rounded border border-[#5B91A3]/30 bg-[#CFEAE0]/55 px-2.5 py-1 text-[10px] font-semibold text-[#2F4A63]">
            North district
          </span>
        </div>

        {/* Status rail */}
        <div className="relative mt-7">
          <div
            aria-hidden
            className="absolute left-[12.5%] right-[12.5%] top-[5px] h-px bg-[#CFEAE0]"
          />
          <div
            aria-hidden
            className="absolute left-[12.5%] top-[5px] h-px w-1/2 bg-[#5B91A3]"
          />

          <div className="relative grid grid-cols-4">
            {TRACKING_STEPS.map((step) => (
              <div key={step.label} className="flex flex-col items-center">
                {step.state === "done" && (
                  <span
                    aria-hidden
                    className="relative z-10 size-2.5 rounded-full border-2 border-white bg-[#5B91A3]"
                  />
                )}
                {step.state === "current" && (
                  <span className="relative z-10 flex size-2.5 items-center justify-center">
                    <span className="deliverix-ping absolute inline-flex size-full rounded-full bg-[#5B91A3]" />
                    <span className="relative inline-flex size-2.5 rounded-full border-2 border-[#5B91A3] bg-[#CFEAE0]" />
                  </span>
                )}
                {step.state === "next" && (
                  <span
                    aria-hidden
                    className="relative z-10 size-2.5 rounded-full border border-[#2F4A63]/30 bg-white"
                  />
                )}
                <span
                  className={`mt-2 text-center text-[10px] leading-4 sm:text-[11px] ${
                    step.state === "current"
                      ? "font-semibold text-[#131B2B]"
                      : step.state === "done"
                        ? "font-medium text-[#2F4A63]"
                        : "text-[#2F4A63]/50"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Event feed */}
        <div className="mt-6 space-y-3 border-t border-[#2F4A63]/10 pt-4">
          {[
            {
              time: "3:18 PM",
              text: "Out for delivery — Amara R. is 2 stops away",
              current: true,
            },
            {
              time: "2:14 PM",
              text: "Picked up from Warehouse 04 · Dock B",
            },
            {
              time: "1:52 PM",
              text: "Order created and ready for dispatch",
            },
          ].map((event) => (
            <div key={event.time} className="flex items-start gap-3">
              <span className="mt-0.5 w-12 shrink-0 font-mono text-[10px] tabular-nums text-[#2F4A63]/55">
                {event.time}
              </span>
              <span
                aria-hidden
                className={`mt-1.5 inline-block size-1.5 shrink-0 rounded-full ${
                  event.current ? "bg-[#5B91A3]" : "bg-[#2F4A63]/25"
                }`}
              />
              <span
                className={`text-[12px] leading-5 ${
                  event.current
                    ? "font-medium text-[#131B2B]"
                    : "text-[#2F4A63]/70"
                }`}
              >
                {event.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 04 — Delivery Confirmation visual                                   */
/* ------------------------------------------------------------------ */

function ConfirmationVisual() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-lg bg-[#2F4A63] lg:block"
      />

      <div className="relative overflow-hidden rounded-lg border border-[#2F4A63]/15 bg-white shadow-[0_28px_56px_-34px_rgba(19,27,43,0.35)]">
        <div className="flex items-center justify-between gap-3 border-b border-[#2F4A63]/10 px-4 py-3 sm:px-5">
          <span className="flex items-center gap-2 text-xs font-semibold text-[#131B2B]">
            <span
              aria-hidden
              className="inline-block size-2 rounded-full bg-[#5B91A3]"
            />
            Delivery complete
          </span>
          <span className="font-mono text-[10px] text-[#2F4A63]/55">
            #DX-2481
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#5B91A3]/40 bg-[#CFEAE0] text-[#2F4A63]">
              <Check className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2F4A63]/55">
                Delivered to
              </p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-[#131B2B]">
                M. Patel
              </p>
              <p className="mt-0.5 text-[12px] text-[#2F4A63]/70">
                18 Cedar Lane · Front door · 4:27 PM
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {[
              { icon: Camera, label: "Photo", value: "Captured" },
              { icon: PenLine, label: "Signature", value: "Captured" },
              { icon: User, label: "Recipient", value: "Confirmed" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-[6px] border border-[#2F4A63]/12 bg-[#CFEAE0]/25 px-2.5 py-2.5"
              >
                <item.icon
                  className="size-3.5 text-[#5B91A3]"
                  aria-hidden="true"
                />
                <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#2F4A63]/60">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#131B2B]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#2F4A63]/10 pt-4 text-[11px] text-[#2F4A63]/70">
            <span className="flex items-center gap-1.5">
              <Check className="size-3.5 text-[#5B91A3]" aria-hidden="true" />
              Order closed
            </span>
            <span>Proof saved to the record</span>
          </div>
        </div>
      </div>

      {/* Customer notification */}
      <div className="relative z-10 mx-4 -mt-4 flex items-start gap-3 rounded-md border border-[#2F4A63]/15 bg-[#CFEAE0] p-3 shadow-[0_16px_32px_-24px_rgba(19,27,43,0.45)] sm:mx-8">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#2F4A63] text-xs font-bold text-white">
          D
        </span>
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] font-semibold text-[#131B2B]">Deliverix</p>
            <span className="text-[10px] text-[#2F4A63]/60">now</span>
          </div>
          <p className="mt-0.5 text-[11px] leading-4 text-[#2F4A63]">
            Your delivery has arrived. Photo and signature are ready to view.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = Array.from(
      section.querySelectorAll<HTMLElement>(".how-reveal"),
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    section.classList.add("how-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#CFEAE0] text-[#131B2B]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        {/* Editorial header */}
        <div className="grid gap-8 border-b border-[#2F4A63]/15 pb-12 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-16">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#2F4A63] sm:text-[13px]">
              <span
                aria-hidden
                className="inline-block h-px w-8 shrink-0 bg-[#5B91A3]"
              />
              How Deliverix works
            </p>
            <h2 className="mt-5 text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[#131B2B] sm:text-5xl xl:text-[3.5rem]">
              From first entry to
              <span className="block text-[#2F4A63]">
                final proof, in four clear steps.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-base leading-7 text-[#131B2B]/70">
              Each step hands off cleanly to the next, so dispatchers, riders
              and customers always know what happens now — and what happens
              next.
            </p>
            <ol className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4A63]/70">
              {["01 Create", "02 Assign", "03 Track", "04 Confirm"].map(
                (label, i, all) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 whitespace-nowrap"
                  >
                    {label}
                    {i < all.length - 1 && (
                      <span aria-hidden className="text-[#5B91A3]">
                        →
                      </span>
                    )}
                  </li>
                ),
              )}
            </ol>
          </div>
        </div>

        {/* Steps */}
        <div className="mt-16 space-y-16 lg:mt-20 lg:space-y-20">
          {/* Step 01 */}
          <article className="how-reveal relative grid gap-8 lg:grid-cols-12 lg:gap-x-10">
            <div className="relative hidden lg:col-span-1 lg:block">
              <div className="relative z-10 flex size-10 items-center justify-center rounded-full border border-[#2F4A63]/25 bg-white font-mono text-[11px] font-semibold text-[#2F4A63] shadow-[0_2px_8px_rgba(19,27,43,0.06)]">
                01
              </div>
              <span
                aria-hidden
                className="absolute left-5 top-12 h-[calc(100%+5rem)] w-px -translate-x-1/2 overflow-hidden bg-[#2F4A63]/15"
              >
                <span className="how-line block h-full w-px bg-[#5B91A3]" />
              </span>
            </div>

            <div className="grid items-center gap-10 lg:col-span-11 lg:grid-cols-11 lg:gap-x-10">
              <div className="order-1 lg:col-span-4">
                <StepCopy
                  step="01"
                  kicker="Order intake"
                  title="Create a Delivery"
                  description="Capture the pickup, drop-off, parcel details and time window in one clean form. Save it as ready for dispatch in seconds."
                  points={[
                    "Customer, addresses and parcel details in one flow",
                    "Choose a service type and promise window",
                    "Saved straight into the ready queue",
                  ]}
                />
              </div>
              <div className="order-2 lg:col-span-7">
                <CreateDeliveryVisual />
              </div>
            </div>
          </article>

          {/* Step 02 */}
          <article className="how-reveal relative grid gap-8 lg:grid-cols-12 lg:gap-x-10">
            <div className="relative hidden lg:col-span-1 lg:block">
              <div className="relative z-10 flex size-10 items-center justify-center rounded-full border border-[#2F4A63]/25 bg-white font-mono text-[11px] font-semibold text-[#2F4A63] shadow-[0_2px_8px_rgba(19,27,43,0.06)]">
                02
              </div>
              <span
                aria-hidden
                className="absolute left-5 top-12 h-[calc(100%+5rem)] w-px -translate-x-1/2 overflow-hidden bg-[#2F4A63]/15"
              >
                <span className="how-line block h-full w-px bg-[#5B91A3]" />
              </span>
            </div>

            <div className="grid items-center gap-10 lg:col-span-11 lg:grid-cols-11 lg:gap-x-10">
              <div className="order-1 lg:order-2 lg:col-span-4">
                <StepCopy
                  step="02"
                  kicker="Matching"
                  title="Smart Rider Assignment"
                  description="Deliverix ranks nearby riders by zone, load and availability, then sends a timed offer to the best match — no manual calls."
                  points={[
                    "Eligible riders scored automatically",
                    "Offer expires safely if unanswered",
                    "Dispatcher stays in control with instant reassign",
                  ]}
                />
              </div>
              <div className="order-2 lg:order-1 lg:col-span-7">
                <AssignmentVisual />
              </div>
            </div>
          </article>

          {/* Step 03 */}
          <article className="how-reveal relative grid gap-8 lg:grid-cols-12 lg:gap-x-10">
            <div className="relative hidden lg:col-span-1 lg:block">
              <div className="relative z-10 flex size-10 items-center justify-center rounded-full border border-[#2F4A63]/25 bg-white font-mono text-[11px] font-semibold text-[#2F4A63] shadow-[0_2px_8px_rgba(19,27,43,0.06)]">
                03
              </div>
              <span
                aria-hidden
                className="absolute left-5 top-12 h-[calc(100%+5rem)] w-px -translate-x-1/2 overflow-hidden bg-[#2F4A63]/15"
              >
                <span className="how-line block h-full w-px bg-[#5B91A3]" />
              </span>
            </div>

            <div className="grid items-center gap-10 lg:col-span-11 lg:grid-cols-11 lg:gap-x-10">
              <div className="order-1 lg:col-span-4">
                <StepCopy
                  step="03"
                  kicker="Visibility"
                  title="Real-Time Tracking"
                  description="Follow every parcel from pickup to doorstep. Status changes update one shared timeline, so customers and teams see the same truth."
                  points={[
                    "Live status on every order",
                    "Customer-friendly tracking link",
                    "Zone-aware ETA and delay context",
                  ]}
                />
              </div>
              <div className="order-2 lg:col-span-7">
                <TrackingStepVisual />
              </div>
            </div>
          </article>

          {/* Step 04 */}
          <article className="how-reveal relative grid gap-8 lg:grid-cols-12 lg:gap-x-10">
            <div className="relative hidden lg:col-span-1 lg:block">
              <div className="relative z-10 flex size-10 items-center justify-center rounded-full border border-[#2F4A63]/25 bg-white font-mono text-[11px] font-semibold text-[#2F4A63] shadow-[0_2px_8px_rgba(19,27,43,0.06)]">
                04
              </div>
            </div>

            <div className="grid items-center gap-10 lg:col-span-11 lg:grid-cols-11 lg:gap-x-10">
              <div className="order-1 lg:order-2 lg:col-span-4">
                <StepCopy
                  step="04"
                  kicker="Closure"
                  title="Delivery Confirmation"
                  description="The rider captures proof at the doorstep and the order closes itself — with a timestamped record everyone can rely on."
                  points={[
                    "Photo, signature and recipient captured at handoff",
                    "Automatic delivery confirmation to the customer",
                    "Complete proof stored on the order",
                  ]}
                />
              </div>
              <div className="order-2 lg:order-1 lg:col-span-7">
                <ConfirmationVisual />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
