"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Inter } from "next/font/google";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  calculateDeliveryCharge,
  deliveryPricing,
  formatBDT,
  formatWeight,
  lastWeightBand,
  parseWeightInGrams,
  type DeliveryZone,
} from "./delivery-pricing-rates";

const inter = Inter({ subsets: ["latin"] });

export function DeliveryPricingSection() {
  const [zone, setZone] = useState<DeliveryZone>(deliveryPricing.zones[0].id);
  const [weight, setWeight] = useState("1");
  const grams = parseWeightInGrams(weight);
  const quote = grams === null ? null : calculateDeliveryCharge(zone, grams);
  const invalidWeight = weight.trim().length > 0 && quote === null;
  const chargeLabel = deliveryPricing.isEstimate ? "Estimated delivery charge" : "Delivery charge";

  return (
    <section
      id="delivery-pricing"
      aria-labelledby="delivery-pricing-heading"
      className={`${inter.className} bg-white text-[#0F393B]`}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 xl:px-16 xl:py-24">
        <h2
          id="delivery-pricing-heading"
          className="max-w-[47rem] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.052em] text-balance"
        >
          Transparent pricing for every delivery.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-[#5D777B] sm:text-lg">
          {deliveryPricing.isEstimate
            ? "Rates shown are temporary estimates in Bangladeshi taka (BDT)."
            : "All delivery rates are in Bangladeshi taka (BDT)."}
        </p>

        <div className="mt-10 grid gap-10 sm:mt-12 lg:grid-cols-[minmax(0,54fr)_minmax(0,46fr)] xl:gap-16">
          <div>
            <h3 id="delivery-rates-heading" className="text-2xl font-semibold tracking-[-0.025em]">
              Delivery rates
            </h3>
            <table
              aria-labelledby="delivery-rates-heading"
              aria-describedby="delivery-overage-note"
              className="mt-5 w-full border-collapse text-left text-sm sm:text-base"
            >
              <thead className="text-[#0D6366]">
                <tr className="border-y border-[#B4C7CA]">
                  <th scope="col" className="py-4 pr-2 font-semibold">Package weight</th>
                  {deliveryPricing.zones.map(({ id, name }) => (
                    <th key={id} scope="col" className="px-2 py-4 text-right font-semibold sm:px-4">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {deliveryPricing.bands.map(({ upToGrams, charge }, index) => (
                  <tr key={upToGrams} className="border-b border-[#B4C7CA]/60">
                    <th scope="row" className="py-4 pr-2 font-medium">
                      {index === 0
                        ? `Up to ${formatWeight(upToGrams)}`
                        : `Over ${formatWeight(deliveryPricing.bands[index - 1].upToGrams)} to ${formatWeight(upToGrams)}`}
                    </th>
                    {deliveryPricing.zones.map(({ id }) => (
                      <td key={id} className="px-2 py-4 text-right font-medium whitespace-nowrap sm:px-4">
                        {formatBDT(charge[id])}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-b border-[#B4C7CA] bg-[#26CFBB]/10">
                  <th scope="row" className="py-4 pr-2 pl-2 font-semibold sm:pl-4">
                    Each additional kg
                  </th>
                  {deliveryPricing.zones.map(({ id }) => (
                    <td key={id} className="px-2 py-4 text-right font-semibold whitespace-nowrap sm:px-4">
                      +{formatBDT(deliveryPricing.additionalPerKg[id])}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
            <p id="delivery-overage-note" className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#5D777B]">
              Above {formatWeight(lastWeightBand.upToGrams)}, any fraction of an extra kilogram is charged as a full kilogram.
            </p>
          </div>

          <div
            role="group"
            aria-labelledby="delivery-calculator-heading"
            className="border-t border-[#B4C7CA]/60 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10 xl:pl-14"
          >
            <h3 id="delivery-calculator-heading" className="text-2xl font-semibold tracking-[-0.025em]">
              Cost calculator
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:gap-5">
              <div>
                <Label htmlFor="delivery-zone">Delivery zone</Label>
                <div className="relative mt-2.5">
                  <select
                    id="delivery-zone"
                    value={zone}
                    onChange={(event) => {
                      const chosenZone = deliveryPricing.zones.find(({ id }) => id === event.target.value);
                      if (chosenZone) setZone(chosenZone.id);
                    }}
                    className="h-12 w-full appearance-none rounded border border-[#B4C7CA] bg-white py-2 pr-9 pl-3 text-base outline-none focus-visible:border-[#0D6366] focus-visible:ring-2 focus-visible:ring-[#26CFBB]"
                  >
                    {deliveryPricing.zones.map(({ id, name }) => (
                      <option key={id} value={id}>{name}</option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#0D6366]" />
                </div>
              </div>

              <div>
                <Label htmlFor="delivery-weight">Package weight</Label>
                <div className="relative mt-2.5">
                  <Input
                    id="delivery-weight"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={weight}
                    onChange={(event) => setWeight(event.target.value)}
                    aria-describedby="delivery-weight-message"
                    aria-invalid={invalidWeight}
                    className="h-12 rounded border-[#B4C7CA] bg-white pr-12 text-base text-[#0F393B] shadow-none focus-visible:border-[#0D6366] focus-visible:ring-2 focus-visible:ring-[#26CFBB] aria-invalid:border-[#0D6366]"
                  />
                  <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-[#5D777B]">
                    kg
                  </span>
                </div>
              </div>
            </div>
            <p id="delivery-weight-message" aria-live="polite" className="mt-3 min-h-5 text-sm leading-relaxed text-[#5D777B]">
              {invalidWeight
                ? "Enter a weight greater than 0 kg with up to three decimal places."
                : "Enter kilograms, for example 0.75."}
            </p>

            <div className="mt-6 border-l-2 border-[#26CFBB] bg-[#26CFBB]/10 px-5 py-5 sm:px-6">
              <p id="delivery-charge-label" className="text-sm font-semibold text-[#0D6366]">{chargeLabel}</p>
              <output
                htmlFor="delivery-zone delivery-weight"
                aria-labelledby="delivery-charge-label"
                className="mt-2 block text-[clamp(2rem,4vw,3rem)] leading-none font-bold tracking-[-0.04em] break-words tabular-nums"
              >
                {quote ? formatBDT(quote.totalCharge) : "—"}
              </output>
              <p className="mt-3 text-sm leading-relaxed text-[#0F393B]/80">
                {quote
                  ? quote.additionalKg > 0
                    ? `${formatBDT(quote.baseCharge)} base + ${quote.additionalKg} × ${formatBDT(quote.additionalRate)} for additional weight`
                    : `Up to ${formatWeight(quote.band.upToGrams)} included in this rate`
                  : "Enter a valid weight to calculate the charge."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
