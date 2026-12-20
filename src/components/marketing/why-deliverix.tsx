"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Link2, Star, TrendingUp } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Shared editorial pieces                                             */
/* ------------------------------------------------------------------ */

type Tone = "light" | "dark" | "ocean";

function Kicker({
  index,
  label,
  tone,
}: {
  index: string;
  label: string;
  tone: Tone;
}) {
  const labelColor =
    tone === "light"
      ? "text-[#2F4A63]"
      : tone === "ocean"
        ? "text-[#131B2B]"
        : "text-[#CFEAE0]";
  const ruleColor =
    tone === "ocean" ? "bg-[#131B2B]/45" : "bg-[#5B91A3]";

  return (
    <div
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] ${labelColor}`}
    >
      <span className="font-mono tracking-normal">{index}</span>
      <span aria-hidden className={`h-px w-5 shrink-0 ${ruleColor}`} />
      <span>{label}</span>
    </div>
  );
}

function Points({ points, tone }: { points: string[]; tone: Tone }) {
  const rule =
    tone === "ocean"
      ? "bg-[#131B2B]/50"
      : tone === "dark"
        ? "bg-[#CFEAE0]/60"
        : "bg-[#5B91A3]";
  const text =
    tone === "ocean"
      ? "text-[#131B2B]"
      : tone === "dark"
        ? "text-[#CFEAE0]/90"
        : "text-[#2F4A63]";

  return (
    <ul className="mt-5 space-y-2.5">
      {points.map((point) => (
        <li key={point} className="flex gap-3">
          <span
            aria-hidden
            className={`mt-[11px] h-px w-4 shrink-0 ${rule}`}
          />
          <span className={`text-sm leading-6 ${text}`}>{point}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* 01 — Faster Delivery Operations                                     */
/* ------------------------------------------------------------------ */

const PACE_BARS = [
  { week: "W1", height: 94 },
  { week: "W2", height: 82 },
  { week: "W3", height: 72 },
  { week: "W4", height: 59 },
  { week: "W5", height: 47 },
  { week: "W6", height: 36 },
];

function FasterVisual() {
  return (
    <div className="rounded-md border border-[#2F4A63]/12 bg-[#CFEAE0]/50 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2F4A63]/60">
            Average time to assign
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-[#131B2B]">
            4m 12s
          </p>
        </div>
        <span className="rounded border border-[#5B91A3]/35 bg-white px-2 py-0.5 text-[10px] font-semibold text-[#2F4A63]">
          ↓ 38%
        </span>
      </div>

      <div className="relative mt-5">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-[46%] border-t border-dashed border-[#2F4A63]/20"
        />
        <div className="relative flex h-24 items-end gap-2 sm:gap-2.5">
          {PACE_BARS.map((bar, i) => (
            <div
              key={bar.week}
              className="flex h-full flex-1 items-end justify-center"
            >
              <div
                className={`why-bar w-full max-w-[26px] rounded-t-[3px] ${
                  i === PACE_BARS.length - 1
                    ? "bg-[#2F4A63]"
                    : "bg-[#5B91A3]/45"
                }`}
                style={{
                  height: `${bar.height}%`,
                  transitionDelay: `${120 + i * 70}ms`,
                }}
              />
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex gap-2 sm:gap-2.5">
          {PACE_BARS.map((bar) => (
            <span
              key={bar.week}
              className="flex-1 text-center font-mono text-[9px] text-[#2F4A63]/50"
            >
              {bar.week}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#2F4A63]/10 pt-2.5 text-[10px] text-[#2F4A63]/65">
        <span>Weeks since switching</span>
        <span className="font-medium text-[#2F4A63]">Target · 5m</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — Reduced Operational Costs                                      */
/* ------------------------------------------------------------------ */

const COST_ROWS = [
  { label: "Manual dispatch calls", width: 62, delta: "−31%" },
  { label: "Failed delivery attempts", width: 42, delta: "−14%" },
  { label: "Idle route overlap", width: 28, delta: "−9%" },
];

function CostVisual() {
  return (
    <div className="rounded-md border border-white/10 bg-[#131B2B] p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#CFEAE0]/60">
            Cost per delivery
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-white">
            $2.84
          </p>
        </div>
        <span className="rounded border border-[#5B91A3]/40 bg-[#5B91A3]/15 px-2 py-0.5 text-[10px] font-semibold text-[#CFEAE0]">
          ↓ 21%
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {COST_ROWS.map((row, i) => (
          <div key={row.label}>
            <div className="flex items-center justify-between gap-3 text-[11px]">
              <span className="text-[#CFEAE0]/75">{row.label}</span>
              <span className="font-semibold tabular-nums text-white">
                {row.delta}
              </span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="why-grow h-full rounded-full bg-[#5B91A3]"
                style={{
                  width: `${row.width}%`,
                  transitionDelay: `${160 + i * 90}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-[#CFEAE0]/55">
        <span>1,240 drops · last 30 days</span>
        <span className="font-medium text-[#CFEAE0]/85">All zones</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — Complete Delivery Visibility                                   */
/* ------------------------------------------------------------------ */

const ORDER_ROWS = [
  {
    id: "#DX-2481",
    initials: "AR",
    name: "Amara R.",
    status: "Out for delivery · 2 stops away",
    eta: "4:30 PM",
    progress: 68,
    live: true,
  },
  {
    id: "#DX-2479",
    initials: "JK",
    name: "Jonas K.",
    status: "Picked up · heading to drop-off",
    eta: "5:10 PM",
    progress: 32,
  },
  {
    id: "#DX-2484",
    initials: "PS",
    name: "Priya S.",
    status: "Delivered · proof captured",
    eta: "1:42 PM",
    progress: 100,
    done: true,
  },
];

function VisibilityVisual() {
  return (
    <div>
      <div className="overflow-hidden rounded-md border border-[#2F4A63]/12 bg-white">
        <div className="flex items-center justify-between gap-2 border-b border-[#2F4A63]/10 px-3 py-2.5">
          <span className="flex items-center gap-2 text-[11px] font-semibold text-[#131B2B]">
            <span className="relative flex size-1.5">
              <span className="deliverix-ping absolute inline-flex size-full rounded-full bg-[#5B91A3]" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#5B91A3]" />
            </span>
            All orders · live
          </span>
          <span className="rounded border border-[#2F4A63]/15 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.1em] text-[#2F4A63]">
            North zone
          </span>
        </div>

        <div className="divide-y divide-[#2F4A63]/10">
          {ORDER_ROWS.map((order, i) => (
            <div
              key={order.id}
              className={`flex items-start gap-2.5 px-3 py-2.5 ${
                order.live ? "bg-[#CFEAE0]/35" : ""
              }`}
            >
              <span
                className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ${
                  order.done
                    ? "bg-[#CFEAE0] text-[#2F4A63]"
                    : order.live
                      ? "bg-[#2F4A63] text-white"
                      : "bg-[#2F4A63]/15 text-[#2F4A63]"
                }`}
              >
                {order.initials}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[12px] font-semibold text-[#131B2B]">
                    {order.name}
                  </p>
                  <span className="shrink-0 font-mono text-[9px] text-[#2F4A63]/55">
                    {order.id}
                  </span>
                </div>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <p className="truncate text-[10px] text-[#2F4A63]/70">
                    {order.status}
                  </p>
                  <span className="shrink-0 text-[10px] font-semibold tabular-nums text-[#2F4A63]">
                    {order.eta}
                  </span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#CFEAE0]">
                  <div
                    className={`why-grow h-full rounded-full ${
                      order.done ? "bg-[#2F4A63]" : "bg-[#5B91A3]"
                    }`}
                    style={{
                      width: `${order.progress}%`,
                      transitionDelay: `${160 + i * 90}ms`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-3 flex items-start gap-2 text-[11px] leading-4 text-[#2F4A63]/75">
        <span
          aria-hidden
          className="mt-[6px] inline-block size-1.5 shrink-0 rounded-full bg-[#5B91A3]"
        />
        One shared timeline for dispatchers, riders and customers — updated as
        it happens.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 04 — Better Customer Experience                                     */
/* ------------------------------------------------------------------ */

function ExperienceVisual() {
  return (
    <div className="relative">
      <div className="mb-2.5 inline-flex items-center gap-1.5 rounded border border-[#131B2B]/15 bg-white/25 px-2.5 py-1 text-[10px] font-medium text-[#131B2B]">
        <Link2 className="size-3" aria-hidden="true" />
        deliverix.co/t/DX-2481
      </div>

      <div className="rounded-md border border-[#131B2B]/12 bg-white p-4 shadow-[0_24px_48px_-30px_rgba(19,27,43,0.55)] sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[11px] font-semibold text-[#131B2B]">
            <span className="flex size-5 items-center justify-center rounded-[4px] bg-[#2F4A63] text-[10px] font-black text-white">
              D
            </span>
            Delivery update
          </span>
          <span className="font-mono text-[10px] text-[#2F4A63]/55">
            #DX-2481
          </span>
        </div>

        <p className="mt-3 text-[13px] leading-5 text-[#131B2B]/75">
          Amara is 2 stops away. Your parcel is on track to arrive around{" "}
          <span className="font-semibold text-[#131B2B]">4:30 PM</span>.
        </p>

        <div className="mt-3.5 flex items-center gap-3 rounded-[6px] border border-[#2F4A63]/10 bg-[#CFEAE0]/45 px-3 py-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2F4A63] text-[10px] font-semibold text-white">
            AR
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold text-[#131B2B]">
              Amara R.
            </p>
            <p className="truncate text-[10px] text-[#2F4A63]/70">
              Scooter · North district
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#2F4A63]">
            <span className="relative flex size-1.5">
              <span className="deliverix-ping absolute inline-flex size-full rounded-full bg-[#5B91A3]" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#5B91A3]" />
            </span>
            Live
          </span>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <span className="text-[10px] leading-4 text-[#2F4A63]/60">
            Shared with customer &amp; support
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#2F4A63] px-2.5 py-1.5 text-[10px] font-semibold text-white">
            Track delivery
            <ArrowRight className="size-3" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="relative z-10 -mt-4 ml-auto w-[88%] max-w-[260px] rounded-md border border-[#2F4A63]/30 bg-[#131B2B] p-3.5 text-white shadow-[0_20px_40px_-24px_rgba(19,27,43,0.65)] sm:-mt-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 text-[#CFEAE0]" aria-hidden>
            {[0, 1, 2, 3, 4].map((star) => (
              <Star key={star} className="size-3 fill-current" />
            ))}
          </div>
          <span className="text-[10px] font-semibold text-[#CFEAE0]">
            5.0
          </span>
        </div>
        <p className="mt-2 text-[11px] leading-4 text-white/80">
          “Kept me updated the whole way — I didn&apos;t have to ask once.”
        </p>
        <p className="mt-1.5 text-[9px] uppercase tracking-[0.12em] text-[#CFEAE0]/50">
          Customer feedback · #DX-2481
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 05 — Smarter Business Decisions                                     */
/* ------------------------------------------------------------------ */

const BRIEF_BARS = [
  { day: "Mon", height: 54 },
  { day: "Tue", height: 66 },
  { day: "Wed", height: 62 },
  { day: "Thu", height: 90, highlight: true },
  { day: "Fri", height: 74 },
  { day: "Sat", height: 52 },
  { day: "Sun", height: 34 },
];

function DecisionsVisual() {
  return (
    <div className="rounded-lg border border-white/10 bg-white p-4 text-[#131B2B] shadow-[0_32px_64px_-40px_rgba(0,0,0,0.6)] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2F4A63]/10 pb-3">
        <span className="flex items-center gap-2 text-xs font-semibold text-[#131B2B]">
          <span
            aria-hidden
            className="inline-block size-2 rounded-full bg-[#5B91A3]"
          />
          Operations brief
        </span>
        <span className="font-mono text-[10px] text-[#2F4A63]/55">
          Week 42 · North zone
        </span>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1.35fr_0.85fr]">
        {/* Chart */}
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2F4A63]/60">
              On-time deliveries
            </p>
            <span className="font-mono text-[10px] text-[#2F4A63]/55">
              Mon – Sun
            </span>
          </div>

          <div className="relative mt-3">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 flex h-32 flex-col justify-between"
            >
              <span className="border-t border-[#2F4A63]/10" />
              <span className="border-t border-[#2F4A63]/10" />
              <span className="border-t border-[#2F4A63]/10" />
              <span className="border-t border-[#2F4A63]/15" />
            </div>

            <div className="relative flex h-32 items-end gap-2 sm:gap-3">
              {BRIEF_BARS.map((bar, i) => (
                <div
                  key={bar.day}
                  className="flex h-full flex-1 items-end justify-center"
                >
                  <div
                    className={`why-bar w-full max-w-[28px] rounded-t-[3px] ${
                      bar.highlight
                        ? "bg-[#5B91A3]"
                        : "bg-[#5B91A3]/30"
                    }`}
                    style={{
                      height: `${bar.height}%`,
                      transitionDelay: `${120 + i * 60}ms`,
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-1.5 flex gap-2 sm:gap-3">
              {BRIEF_BARS.map((bar) => (
                <span
                  key={bar.day}
                  className={`flex-1 text-center text-[9px] ${
                    bar.highlight
                      ? "font-semibold text-[#2F4A63]"
                      : "text-[#2F4A63]/50"
                  }`}
                >
                  {bar.day}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Insight */}
        <div className="flex flex-col rounded-md bg-[#CFEAE0] p-4">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2F4A63]">
            <TrendingUp className="size-3.5" aria-hidden="true" />
            Insight
          </p>
          <p className="mt-2 text-[12px] leading-5 text-[#131B2B]">
            Thursday&apos;s 2 PM peak ran 14% above average. Shifting one rider
            earlier could cut wait time by 12%.
          </p>

          <dl className="mt-4 space-y-2 border-t border-[#2F4A63]/15 pt-3 text-[11px]">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#2F4A63]">On-time rate</dt>
              <dd className="font-semibold tabular-nums text-[#131B2B]">
                94%
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#2F4A63]">Cost per drop</dt>
              <dd className="font-semibold tabular-nums text-[#131B2B]">
                $2.84
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#2F4A63]">Customer rating</dt>
              <dd className="font-semibold tabular-nums text-[#131B2B]">
                4.8 / 5
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function WhyDeliverixSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = Array.from(
      section.querySelectorAll<HTMLElement>(".why-reveal"),
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    section.classList.add("why-ready");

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
      id="why-deliverix"
      ref={sectionRef}
      aria-labelledby="why-deliverix-heading"
      className="relative overflow-hidden bg-[#131B2B] text-white"
    >
      <div className="mx-auto w-full max-w-[1360px] px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        {/* Editorial header */}
        <div className="why-reveal grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-16">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#CFEAE0] sm:text-[13px]">
              <span
                aria-hidden
                className="inline-block h-px w-8 shrink-0 bg-[#5B91A3]"
              />
              Why Deliverix
            </p>
            <h2
              id="why-deliverix-heading"
              className="mt-5 text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl xl:text-[3.5rem]"
            >
              The difference shows up
              <span className="block text-[#CFEAE0]">
                across the whole operation.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-base leading-7 text-white/70">
              When dispatch, riders and customers work from one system, the
              gains compound — quicker days, leaner costs, and customers who
              hear from you before they have to ask.
            </p>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CFEAE0]/65">
              Five outcomes · one workspace
            </p>
          </div>
        </div>

        {/* Outcomes */}
        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          {/* 01 — Faster Delivery Operations */}
          <article className="why-reveal flex flex-col rounded-lg bg-white p-6 text-[#131B2B] sm:p-8 lg:col-span-7 lg:p-9">
            <Kicker index="01" label="Speed" tone="light" />

            <div className="mt-5 grid flex-1 items-center gap-7 md:grid-cols-[0.9fr_1.1fr] lg:grid-cols-1 xl:grid-cols-[0.9fr_1.1fr]">
              <div>
                <h3 className="text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[#131B2B] sm:text-[2rem]">
                  Faster Delivery Operations
                </h3>
                <p className="mt-3.5 max-w-sm text-[15px] leading-7 text-[#131B2B]/70">
                  Less time between an order being ready and a rider being on
                  the road. Auto-matching and timed offers keep every shift
                  moving at pace.
                </p>
                <Points
                  tone="light"
                  points={[
                    "Faster handoffs from dispatcher to rider",
                    "More deliveries completed per shift",
                  ]}
                />
              </div>

              <FasterVisual />
            </div>
          </article>

          {/* 02 — Reduced Operational Costs */}
          <article
            className="why-reveal flex flex-col rounded-lg bg-[#2F4A63] p-6 text-white sm:p-8 lg:col-span-5 lg:p-9"
            style={{ transitionDelay: "90ms" }}
          >
            <Kicker index="02" label="Efficiency" tone="dark" />

            <h3 className="mt-5 text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-[2rem]">
              Reduced Operational Costs
            </h3>
            <p className="mt-3.5 max-w-md text-[15px] leading-7 text-white/75">
              Fewer manual calls, fewer failed attempts and cleaner routes keep
              more of every delivery budget on the road.
            </p>

            <div className="mt-6">
              <CostVisual />
            </div>
          </article>

          {/* 03 — Complete Delivery Visibility */}
          <article className="why-reveal flex flex-col rounded-lg bg-[#CFEAE0] p-6 text-[#131B2B] sm:p-8 lg:col-span-5 lg:p-9">
            <Kicker index="03" label="Clarity" tone="light" />

            <h3 className="mt-5 text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[#131B2B] sm:text-[2rem]">
              Complete Delivery Visibility
            </h3>
            <p className="mt-3.5 max-w-md text-[15px] leading-7 text-[#131B2B]/75">
              One live view of every order, rider and handoff — from the ready
              queue to the doorstep, with no gaps between tools.
            </p>

            <div className="mt-6">
              <VisibilityVisual />
            </div>
          </article>

          {/* 04 — Better Customer Experience */}
          <article
            className="why-reveal flex flex-col rounded-lg bg-[#5B91A3] p-6 text-[#131B2B] sm:p-8 lg:col-span-7 lg:p-9"
            style={{ transitionDelay: "90ms" }}
          >
            <Kicker index="04" label="Experience" tone="ocean" />

            <div className="mt-5 grid flex-1 items-center gap-8 md:grid-cols-[0.95fr_1.05fr] lg:grid-cols-1 xl:grid-cols-[0.95fr_1.05fr]">
              <div>
                <h3 className="text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[#131B2B] sm:text-[2rem]">
                  Better Customer Experience
                </h3>
                <p className="mt-3.5 max-w-sm text-[15px] leading-7 text-[#131B2B]">
                  Customers see what&apos;s happening before they have to ask.
                  Clear ETAs, proactive updates and proof at the door build
                  trust with every delivery.
                </p>
                <Points
                  tone="ocean"
                  points={[
                    "Proactive tracking updates they can follow",
                    "Proof of delivery they can keep",
                  ]}
                />
              </div>

              <ExperienceVisual />
            </div>
          </article>

          {/* 05 — Smarter Business Decisions */}
          <article
            className="why-reveal mt-2 grid gap-10 border-t border-white/10 pt-10 sm:mt-4 lg:col-span-12 lg:mt-6 lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:pt-14"
            style={{ transitionDelay: "90ms" }}
          >
            <div className="lg:col-span-4">
              <Kicker index="05" label="Intelligence" tone="dark" />

              <h3 className="mt-5 text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-[2rem]">
                Smarter Business Decisions
              </h3>
              <p className="mt-3.5 max-w-md text-[15px] leading-7 text-white/70">
                Every delivery leaves a pattern. See where time and cost slip
                by zone, day and rider — and act before the next peak.
              </p>
              <Points
                tone="dark"
                points={[
                  "Weekly operations briefs, not raw exports",
                  "Zone-level trends on time, cost and service",
                  "One-click sharing for the Monday stand-up",
                ]}
              />
            </div>

            <div className="lg:col-span-8">
              <DecisionsVisual />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
