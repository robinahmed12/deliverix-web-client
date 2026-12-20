import Image from "next/image";
import {
  Camera,
  Check,
  Clock,
  MapPin,
  PenLine,
  Send,
  Sparkles,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Shared copy block                                                   */
/* ------------------------------------------------------------------ */

function FeatureCopy({
  index,
  kicker,
  title,
  description,
  points,
  tone = "light",
}: {
  index: string;
  kicker: string;
  title: string;
  description: string;
  points: string[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div>
      <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em]">
        <span className="text-[#5B91A3]">{index}</span>
        <span aria-hidden className="h-px w-6 bg-[#5B91A3]" />
        <span className={dark ? "text-[#CFEAE0]" : "text-[#2F4A63]"}>
          {kicker}
        </span>
      </div>

      <h3
        className={`mt-5 text-[1.85rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[2.15rem] ${
          dark ? "text-white" : "text-[#131B2B]"
        }`}
      >
        {title}
      </h3>

      <p
        className={`mt-4 text-[15px] leading-7 sm:text-base ${
          dark ? "text-white/70" : "text-[#131B2B]/70"
        }`}
      >
        {description}
      </p>

      <ul className="mt-7 space-y-3.5">
        {points.map((point) => (
          <li key={point} className="flex gap-3">
            <span
              aria-hidden
              className={`mt-[11px] h-px w-4 shrink-0 ${
                dark ? "bg-[#CFEAE0]/70" : "bg-[#5B91A3]"
              }`}
            />
            <span
              className={`text-sm leading-6 ${
                dark ? "text-[#CFEAE0]/85" : "text-[#2F4A63]"
              }`}
            >
              {point}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 01 — Smart Dispatch visual                                          */
/* ------------------------------------------------------------------ */

function DispatchVisual() {
  return (
    <div className="relative rounded-lg border border-[#2F4A63]/10 bg-[#CFEAE0]/55 p-3 sm:p-5 lg:p-7">
      <div className="overflow-hidden rounded-md border border-[#2F4A63]/15 bg-white shadow-[0_28px_56px_-34px_rgba(19,27,43,0.35)]">
        {/* Board header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#2F4A63]/10 px-4 py-3 sm:px-5">
          <span className="flex items-center gap-2 text-xs font-semibold text-[#131B2B]">
            <span
              aria-hidden
              className="inline-block size-2 rounded-full bg-[#5B91A3]"
            />
            Dispatch board
          </span>
          <span className="rounded border border-[#2F4A63]/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#2F4A63]">
            Zone · North
          </span>
        </div>

        <div className="grid md:grid-cols-[1.08fr_1fr]">
          {/* Ready queue */}
          <div className="border-b border-[#2F4A63]/10 p-4 sm:p-5 md:border-b-0 md:border-r">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2F4A63]/65">
                Ready queue
              </p>
              <span className="text-[10px] font-medium text-[#2F4A63]/50">
                3 orders
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {/* Unselected rows */}
              <div className="flex items-center justify-between gap-3 rounded-[6px] px-2.5 py-2.5">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-medium text-[#2F4A63]/55">
                    #DX-2479
                  </p>
                  <p className="mt-0.5 truncate text-[13px] font-medium text-[#131B2B]">
                    2 parcels · 1.4 km
                  </p>
                </div>
                <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.12em] text-[#2F4A63]/50">
                  Waiting
                </span>
              </div>

              {/* Selected row */}
              <div className="relative rounded-[6px] border border-[#5B91A3]/35 bg-[#CFEAE0]/70 px-2.5 py-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold text-[#2F4A63]">
                      #DX-2481
                    </p>
                    <p className="mt-0.5 truncate text-[13px] font-semibold text-[#131B2B]">
                      2 parcels · 1.1 km
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#2F4A63]">
                    <span className="relative flex size-1.5">
                      <span className="deliverix-ping absolute inline-flex size-full rounded-full bg-[#5B91A3]" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-[#5B91A3]" />
                    </span>
                    Matching
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-[6px] px-2.5 py-2.5">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-medium text-[#2F4A63]/55">
                    #DX-2483
                  </p>
                  <p className="mt-0.5 truncate text-[13px] font-medium text-[#131B2B]">
                    1 parcel · 2.8 km
                  </p>
                </div>
                <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.12em] text-[#2F4A63]/50">
                  Waiting
                </span>
              </div>
            </div>
          </div>

          {/* Driver match */}
          <div className="flex flex-col p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2F4A63]/65">
                Driver match
              </p>
              <span className="rounded border border-[#5B91A3]/30 bg-[#CFEAE0]/60 px-1.5 py-0.5 text-[10px] font-semibold text-[#2F4A63]">
                Auto
              </span>
            </div>

            <div className="mt-3 rounded-md border border-[#2F4A63]/12 p-3.5">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#2F4A63] text-[11px] font-semibold text-white">
                  AR
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#131B2B]">
                    Amara R.
                  </p>
                  <p className="truncate text-[11px] text-[#2F4A63]/70">
                    Scooter · 2.1 km away
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#5B91A3]/35 bg-[#CFEAE0] px-2 py-0.5 text-[10px] font-semibold text-[#131B2B]">
                  Available
                </span>
              </div>

              <div className="mt-3 border-t border-[#2F4A63]/10 pt-3">
                <div className="flex items-center justify-between text-[11px] text-[#2F4A63]">
                  <span>Offer window</span>
                  <span className="font-mono tabular-nums">01:42</span>
                </div>
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[#CFEAE0]">
                  <div className="deliverix-offer h-full rounded-full bg-[#5B91A3]" />
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2 text-[11px] leading-4 text-[#2F4A63]/75">
              <Check
                className="mt-0.5 size-3.5 shrink-0 text-[#5B91A3]"
                aria-hidden="true"
              />
              Matches zone, load and vehicle capacity before the offer is sent.
            </div>

            <div className="mt-auto pt-4">
              <div className="flex items-center justify-between border-t border-[#2F4A63]/10 pt-3 text-[10px] text-[#2F4A63]/60">
                <span>Expires safely if unanswered</span>
                <span className="font-medium text-[#2F4A63]">~1.2s match</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — Real-Time Delivery Tracking visual                             */
/* ------------------------------------------------------------------ */

function TrackingVisual() {
  return (
    <div className="rounded-lg border border-[#5B91A3]/25 bg-[#2F4A63]/15 p-3 sm:p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[11px] font-medium text-[#CFEAE0]/60">
            #DX-2481
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5B91A3]/40 bg-[#5B91A3]/15 px-2 py-0.5 text-[10px] font-semibold text-[#CFEAE0]">
            <span className="relative flex size-1.5">
              <span className="deliverix-ping absolute inline-flex size-full rounded-full bg-[#CFEAE0]" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#CFEAE0]" />
            </span>
            Out for delivery
          </span>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-[0.14em] text-[#CFEAE0]/50">
            ETA
          </p>
          <p className="text-xs font-semibold tabular-nums text-white">
            4:30 PM · 2 stops away
          </p>
        </div>
      </div>

      {/* Map */}
      <div className="relative overflow-hidden rounded-md border border-[#5B91A3]/20 bg-[#131B2B]">
        <svg
          viewBox="0 0 560 250"
          role="img"
          aria-label="Route map showing a parcel moving from pickup to drop-off"
          className="block h-auto w-full"
        >
          <defs>
            <pattern
              id="deliverix-tracking-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#2F4A63"
                strokeOpacity="0.55"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="560" height="250" fill="url(#deliverix-tracking-grid)" />

          {/* Route */}
          <path
            d="M 54 184 C 142 184 148 92 262 92 S 398 160 506 78"
            fill="none"
            stroke="#5B91A3"
            strokeOpacity="0.45"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 54 184 C 142 184 148 92 262 92 S 398 160 506 78"
            fill="none"
            stroke="#CFEAE0"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="7 8"
            className="deliverix-route"
          />

          {/* Pickup */}
          <circle cx="54" cy="184" r="6" fill="#CFEAE0" />
          <circle
            cx="54"
            cy="184"
            r="11"
            fill="none"
            stroke="#5B91A3"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <text
            x="54"
            y="214"
            textAnchor="middle"
            fill="#CFEAE0"
            fillOpacity="0.72"
            fontSize="10"
          >
            Pickup · 2:14 PM
          </text>

          {/* Current position */}
          <g>
            <circle
              cx="262"
              cy="92"
              r="8"
              fill="#5B91A3"
              className="deliverix-ping"
            />
            <circle
              cx="262"
              cy="92"
              r="7"
              fill="#CFEAE0"
              stroke="#131B2B"
              strokeWidth="3"
            />
          </g>
          <text
            x="262"
            y="68"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="600"
          >
            In transit
          </text>

          {/* Drop-off */}
          <circle
            cx="506"
            cy="78"
            r="6"
            fill="#131B2B"
            stroke="#5B91A3"
            strokeWidth="2.5"
          />
          <circle cx="506" cy="78" r="2" fill="#CFEAE0" />
          <text
            x="506"
            y="56"
            textAnchor="middle"
            fill="#CFEAE0"
            fillOpacity="0.72"
            fontSize="10"
          >
            Drop-off
          </text>
        </svg>

        {/* Location label */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded border border-[#5B91A3]/30 bg-[#131B2B]/90 px-2 py-1 text-[10px] font-medium text-[#CFEAE0]">
          <MapPin className="size-3 text-[#5B91A3]" aria-hidden="true" />
          North district · live
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-4 grid gap-2.5 px-1 sm:grid-cols-3 sm:gap-3">
        {[
          { label: "Picked up", time: "2:14 PM", state: "done" },
          { label: "Out for delivery", time: "3:18 PM", state: "current" },
          { label: "Delivered", time: "—", state: "next" },
        ].map((step) => (
          <div key={step.label} className="flex items-center gap-2.5">
            <span
              aria-hidden
              className={`inline-block size-1.5 shrink-0 rounded-full ${
                step.state === "done"
                  ? "bg-[#CFEAE0]"
                  : step.state === "current"
                    ? "bg-[#5B91A3] ring-2 ring-[#5B91A3]/30"
                    : "border border-[#5B91A3]/50 bg-transparent"
              }`}
            />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium text-[#CFEAE0]/90">
                {step.label}
              </p>
              <p className="text-[10px] tabular-nums text-[#CFEAE0]/50">
                {step.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — Proof of Delivery visual                                       */
/* ------------------------------------------------------------------ */

function ProofVisual() {
  return (
    <div className="relative rounded-lg border border-[#2F4A63]/10 bg-[#CFEAE0]/55 p-4 sm:p-6 lg:p-8">
      <div className="relative mx-auto max-w-[520px]">
        {/* Sheet underneath */}
        <div
          aria-hidden
          className="absolute inset-0 translate-x-2 translate-y-2 rounded-md border border-[#2F4A63]/10 bg-white/55"
        />

        <div className="relative rounded-md border border-[#2F4A63]/15 bg-white p-4 shadow-[0_28px_56px_-34px_rgba(19,27,43,0.35)] sm:p-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[#2F4A63]/10 pb-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2F4A63]/60">
                Delivery record
              </p>
              <p className="mt-1 font-mono text-xs font-medium text-[#131B2B]">
                #DX-2481
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#5B91A3]/30 bg-[#CFEAE0] px-2.5 py-1 text-[11px] font-semibold text-[#131B2B]">
              <Check className="size-3 text-[#5B91A3]" aria-hidden="true" />
              Delivered
            </span>
          </div>

          {/* Content */}
          <div className="mt-4 grid gap-4 sm:grid-cols-[142px_1fr]">
            {/* Photo */}
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] border border-[#2F4A63]/10 bg-[#CFEAE0]">
                <Image
                  src="/rider/deliverix-rider-teal.webp"
                  alt="Delivery photo captured by the rider"
                  fill
                  sizes="142px"
                  className="object-cover object-[50%_26%]"
                />
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-[10px] font-medium text-[#2F4A63]/65">
                <Camera className="size-3 text-[#5B91A3]" aria-hidden="true" />
                Photo · 4:26 PM
              </p>
            </div>

            {/* Recipient + signature */}
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2F4A63]/60">
                Received by
              </p>
              <p className="mt-1 text-lg font-semibold tracking-tight text-[#131B2B]">
                M. Patel
              </p>
              <p className="mt-0.5 text-[11px] text-[#2F4A63]/65">
                Signed at 4:27 PM · Front door
              </p>

              <div className="mt-3 rounded-[4px] border border-dashed border-[#2F4A63]/20 bg-[#CFEAE0]/25 px-3 pb-2 pt-1">
                <svg
                  viewBox="0 0 180 44"
                  aria-label="Recipient signature"
                  className="h-11 w-full"
                >
                  <path
                    d="M6 30 C 14 8, 22 6, 26 24 S 38 36, 44 18 C 50 2, 56 30, 62 22 S 76 10, 84 24 S 98 32, 108 16 C 116 4, 120 24, 128 22 S 146 12, 174 18"
                    fill="none"
                    stroke="#2F4A63"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    className="deliverix-sign"
                  />
                </svg>
                <p className="flex items-center gap-1.5 text-[10px] font-medium text-[#2F4A63]/60">
                  <PenLine className="size-3 text-[#5B91A3]" aria-hidden="true" />
                  Signature captured
                </p>
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#2F4A63]/10 pt-4 text-[11px] text-[#2F4A63]">
            {["Photo attached", "Signature captured", "Recipient confirmed"].map(
              (item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <Check
                    className="size-3.5 text-[#5B91A3]"
                    aria-hidden="true"
                  />
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 04 — AI-Powered Customer Support visual                             */
/* ------------------------------------------------------------------ */

function SupportVisual() {
  return (
    <div className="relative">
      {/* Offset mint plate for depth */}
      <div
        aria-hidden
        className="absolute -bottom-3 -left-3 hidden h-full w-full rounded-lg bg-[#CFEAE0] lg:block"
      />

      <div className="relative overflow-hidden rounded-lg border border-[#2F4A63]/40 bg-[#131B2B] text-white shadow-[0_28px_56px_-34px_rgba(19,27,43,0.55)]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#CFEAE0] text-[#131B2B]">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">
                Deliverix Assistant
              </p>
              <p className="flex items-center gap-1.5 text-[11px] text-[#CFEAE0]/65">
                <span className="relative flex size-1.5">
                  <span className="deliverix-ping absolute inline-flex size-full rounded-full bg-[#5B91A3]" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-[#5B91A3]" />
                </span>
                Order-aware · online
              </p>
            </div>
          </div>
          <span className="hidden shrink-0 rounded border border-[#5B91A3]/30 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#CFEAE0]/70 sm:inline-block">
            Avg. reply 3s
          </span>
        </div>

        {/* Conversation */}
        <div className="space-y-3.5 px-4 py-5 sm:px-5">
          {/* Customer */}
          <div className="flex flex-col items-end">
            <div className="max-w-[85%] rounded-lg rounded-br-[3px] bg-[#2F4A63] px-3.5 py-2.5 text-[13px] leading-5 text-white">
              Where is my order #DX-2481?
            </div>
            <span className="mt-1 pr-1 text-[10px] text-[#CFEAE0]/45">
              Customer · 4:18 PM
            </span>
          </div>

          {/* Assistant */}
          <div className="flex flex-col items-start">
            <div className="max-w-[92%] rounded-lg rounded-bl-[3px] border border-[#5B91A3]/25 bg-white/[0.04] px-3.5 py-2.5 text-[13px] leading-5 text-white/90">
              It&apos;s out for delivery and 2 stops away — arriving around
              4:30 PM.
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-[4px] bg-[#CFEAE0] px-2.5 py-1.5 text-[11px] font-semibold text-[#131B2B]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden
                    className="inline-block size-1.5 rounded-full bg-[#5B91A3]"
                  />
                  Out for delivery
                </span>
                <span className="text-[#2F4A63]/50">·</span>
                <span className="font-medium text-[#2F4A63]">
                  ETA 4:30 PM
                </span>
              </div>
            </div>
            <span className="mt-1 pl-1 text-[10px] text-[#CFEAE0]/45">
              Assistant · replied instantly
            </span>
          </div>

          {/* Customer */}
          <div className="flex flex-col items-end">
            <div className="max-w-[85%] rounded-lg rounded-br-[3px] bg-[#2F4A63] px-3.5 py-2.5 text-[13px] leading-5 text-white">
              Great — can I get proof once it arrives?
            </div>
          </div>

          {/* Assistant */}
          <div className="flex flex-col items-start">
            <div className="max-w-[92%] rounded-lg rounded-bl-[3px] border border-[#5B91A3]/25 bg-white/[0.04] px-3.5 py-2.5 text-[13px] leading-5 text-white/90">
              Of course. I&apos;ll send the delivery photo and signature here the
              moment it&apos;s confirmed.
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Track live", "Delivery proof", "Talk to a human"].map(
                (action) => (
                  <span
                    key={action}
                    className="rounded border border-[#5B91A3]/30 px-2 py-1 text-[10px] font-medium text-[#CFEAE0]/75"
                  >
                    {action}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Composer */}
        <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2">
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="deliverix-dot size-1 rounded-full bg-[#CFEAE0]/70" />
              <span
                className="deliverix-dot size-1 rounded-full bg-[#CFEAE0]/70"
                style={{ animationDelay: "0.15s" }}
              />
              <span
                className="deliverix-dot size-1 rounded-full bg-[#CFEAE0]/70"
                style={{ animationDelay: "0.3s" }}
              />
            </span>
            <span className="truncate text-[12px] text-[#CFEAE0]/45">
              Ask about an order…
            </span>
          </div>
          <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#5B91A3] text-[#131B2B]"
          >
            <Send className="size-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function CoreFeaturesSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-white text-[#131B2B]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        {/* Editorial header */}
        <div className="grid gap-8 border-b border-[#CFEAE0] pb-12 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-16">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#2F4A63] sm:text-[13px]">
              <span
                aria-hidden
                className="inline-block h-px w-8 shrink-0 bg-[#5B91A3]"
              />
              Core capabilities
            </p>
            <h2 className="mt-5 text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[#131B2B] sm:text-5xl xl:text-[3.5rem]">
              The quiet work behind
              <span className="block text-[#2F4A63]">
                every on-time delivery.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-base leading-7 text-[#131B2B]/70">
              Four connected tools keep dispatchers, drivers and customers
              moving in step — from the first assignment to the final
              signature.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4A63]/60">
              <span>01 Dispatch</span>
              <span>02 Tracking</span>
              <span>03 Proof</span>
              <span>04 Support</span>
            </div>
          </div>
        </div>

        {/* 01 — Smart Dispatch */}
        <article className="mt-16 grid items-center gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-4">
            <FeatureCopy
              index="01"
              kicker="Dispatch"
              title="Smart Dispatch"
              description="Turn a ready queue into the right driver, fast. Deliverix matches orders by zone, load and availability, then runs the offer lifecycle for you."
              points={[
                "Eligible-driver matching by zone and workload",
                "Timed offers that expire safely on their own",
                "Reassign or withdraw in one clear move",
              ]}
            />
          </div>
          <div className="lg:col-span-8">
            <DispatchVisual />
          </div>
        </article>

        {/* 02 — Real-Time Delivery Tracking (dark editorial band) */}
        <article className="mt-16 rounded-xl bg-[#131B2B] px-5 py-10 text-white sm:px-8 sm:py-12 lg:mt-24 lg:px-12 lg:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-x-14">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <TrackingVisual />
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <FeatureCopy
                index="02"
                kicker="Live visibility"
                title="Real-Time Delivery Tracking"
                description="Every handoff updates one shared timeline. Dispatchers see where a parcel is, customers get a clear ETA, and support stops chasing updates."
                points={[
                  "Every status change in a single order timeline",
                  "Customer-friendly tracking without support calls",
                  "Zone-aware ETA context for better decisions",
                ]}
                tone="dark"
              />
            </div>
          </div>
        </article>

        {/* 03 — Proof of Delivery */}
        <article className="mt-16 grid items-center gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-x-14">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <ProofVisual />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <FeatureCopy
              index="03"
              kicker="Trust at the doorstep"
              title="Proof of Delivery"
              description="Close every delivery with a record that both sides can trust — a photo, a signature and the recipient's name, captured in one simple flow."
              points={[
                "Photo, signature and recipient name in one step",
                "Timestamped proof attached to the order",
                "Instant confirmation for customers and support",
              ]}
            />
            <p className="mt-6 border-l-2 border-[#5B91A3] pl-4 text-sm leading-6 text-[#2F4A63]">
              No paperwork to chase. No disputes about whether it arrived.
            </p>
          </div>
        </article>

        {/* 04 — AI-Powered Customer Support */}
        <article className="mt-16 grid items-center gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-x-14">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <SupportVisual />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <FeatureCopy
              index="04"
              kicker="Always-on assistance"
              title="AI-Powered Customer Support"
              description="An order-aware assistant answers common questions instantly, checks live delivery status, and hands off to your team when a conversation needs a human."
              points={[
                "Automated assistance for order and delivery questions",
                "Instant responses with live delivery status lookups",
                "Seamless handoff to a human agent when needed",
              ]}
            />
            <div className="mt-6 flex items-center gap-3 rounded-md border border-[#CFEAE0] bg-[#CFEAE0]/35 px-4 py-3 text-sm text-[#2F4A63]">
              <Clock className="size-4 shrink-0 text-[#5B91A3]" aria-hidden="true" />
              <span>Always on — even after hours, when customers are still asking.</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
