const gramsPerKg = 1_000;

// Enter charges in BDT and keep the weight limits in ascending order.
export const deliveryPricing = {
  isEstimate: true,
  zones: [
    { id: "inside-dhaka", name: "Inside Dhaka" },
    { id: "outside-dhaka", name: "Outside Dhaka" },
  ],
  bands: [
    { upToGrams: 500, charge: { "inside-dhaka": 60, "outside-dhaka": 110 } },
    { upToGrams: 1_000, charge: { "inside-dhaka": 70, "outside-dhaka": 130 } },
    { upToGrams: 2_000, charge: { "inside-dhaka": 90, "outside-dhaka": 170 } },
  ],
  additionalPerKg: { "inside-dhaka": 20, "outside-dhaka": 40 },
} as const;

export type DeliveryZone = (typeof deliveryPricing.zones)[number]["id"];
export const lastWeightBand = deliveryPricing.bands[deliveryPricing.bands.length - 1];

const weightFormatter = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 3 });
const currencyFormatter = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
  currencyDisplay: "narrowSymbol",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatWeight(grams: number) {
  return `${weightFormatter.format(grams / gramsPerKg)} kg`;
}

export function formatBDT(amount: number) {
  return currencyFormatter.format(amount);
}

export function parseWeightInGrams(input: string) {
  const value = input.trim();
  if (!/^(?:\d+(?:\.\d{0,3})?|\.\d{1,3})$/.test(value)) {
    return null;
  }

  const [whole, fraction = ""] = value.split(".");
  const grams = Number(whole) * gramsPerKg + Number(fraction.padEnd(3, "0"));
  return Number.isSafeInteger(grams) && grams > 0 ? grams : null;
}

export function calculateDeliveryCharge(zone: DeliveryZone, grams: number) {
  const band = deliveryPricing.bands.find(({ upToGrams }) => grams <= upToGrams) ?? lastWeightBand;
  const baseCharge = band.charge[zone];
  const additionalRate = deliveryPricing.additionalPerKg[zone];
  const additionalKg = Math.max(0, Math.ceil((grams - lastWeightBand.upToGrams) / gramsPerKg));
  const totalPoisha = Math.round(baseCharge * 100) + additionalKg * Math.round(additionalRate * 100);

  if (!Number.isSafeInteger(totalPoisha)) return null;

  return {
    band,
    baseCharge,
    additionalRate,
    additionalKg,
    totalCharge: totalPoisha / 100,
  };
}
