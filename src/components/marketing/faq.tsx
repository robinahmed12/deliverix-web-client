"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Inter } from "next/font/google";
import Link from "next/link";
import { deliveryPricing, formatWeight, lastWeightBand } from "./delivery-pricing-rates";

const inter = Inter({ subsets: ["latin"] });

const answerLink =
  "font-medium text-[#0D6366] underline underline-offset-4 hover:text-[#0F393B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6366]";

const questions = [
  {
    id: "coverage",
    question: "Where can I send a delivery?",
    answer: (
      <>
        Inside Dhaka and Outside Dhaka are pricing categories. Ask{" "}
        <Link href="/portal/support" prefetch={false} className={answerLink}>
          customer support
        </Link>{" "}
        whether your pickup and drop-off addresses are covered.
      </>
    ),
  },
  {
    id: "pricing",
    question: "How is delivery pricing calculated?",
    answer: (
      <>
        The{" "}
        <a href="#delivery-pricing" className={answerLink}>
          pricing calculator
        </a>{" "}
        uses your delivery zone and parcel weight. Above{" "}
        {formatWeight(lastWeightBand.upToGrams)}, it counts any fraction of an
        extra kilogram as a full kilogram.
        {deliveryPricing.isEstimate && " The rates shown are temporary estimates."}
      </>
    ),
  },
  {
    id: "tracking",
    question: "How do I track my order?",
    answer: (
      <>
        Sign in and open your order under{" "}
        <Link href="/portal/orders" prefetch={false} className={answerLink}>
          My Deliveries
        </Link>{" "}
        to see its current status and tracking timeline.
      </>
    ),
  },
  {
    id: "delivery-time",
    question: "How long will my delivery take?",
    answer:
      "Timing depends on the route and delivery progress. Check your order for the latest status, or ask support about timing for a specific delivery.",
  },
  {
    id: "proof",
    question: "Where can I find proof of delivery?",
    answer:
      "Open a completed order in My Deliveries. Any available proof appears in the Proof of Delivery section of the order.",
  },
  {
    id: "support",
    question: "How do I get help with a delivery?",
    answer: (
      <>
        Sign in and open the{" "}
        <Link href="/portal/support" prefetch={false} className={answerLink}>
          Support &amp; Knowledge Center
        </Link>{" "}
        to find help articles or use the support chat. Have your order number
        handy if your question is about a delivery.
      </>
    ),
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={`${inter.className} border-t border-[#B4C7CA]/40 bg-white text-[#0F393B]`}
    >
      <div className="mx-auto grid max-w-[1440px] items-start gap-8 px-5 py-16 sm:gap-10 sm:px-10 sm:py-20 lg:grid-cols-[minmax(0,39fr)_minmax(0,61fr)] xl:gap-20 xl:px-16 xl:py-24">
        <div>
          <h2
            id="faq-heading"
            className="max-w-[13ch] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.052em] text-balance"
          >
            Everything you need to know.
          </h2>
          <p className="mt-5 max-w-[35ch] text-base leading-relaxed text-[#5D777B] sm:text-lg">
            Answers to common questions about sending, tracking, and receiving a delivery.
          </p>
        </div>

        <Accordion.Root
          defaultValue={["coverage"]}
          keepMounted
          className="border-t border-[#B4C7CA]/70"
        >
          {questions.map(({ id, question, answer }) => (
            <Accordion.Item key={id} value={id} className="border-b border-[#B4C7CA]/70">
              <Accordion.Header>
                <Accordion.Trigger
                  aria-controls={`faq-${id}-answer`}
                  className="group flex min-h-16 w-full cursor-pointer items-center justify-between gap-5 py-4 text-left text-base leading-snug font-semibold tracking-[-0.015em] text-[#0F393B] outline-none hover:text-[#0D6366] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6366] sm:text-lg"
                >
                  {question}
                  <span
                    aria-hidden="true"
                    className="relative grid size-8 shrink-0 place-items-center rounded-full text-[#0D6366] motion-safe:transition-colors group-aria-expanded:bg-[#26CFBB] group-aria-expanded:text-[#0F393B]"
                  >
                    <span className="absolute h-px w-3.5 bg-current" />
                    <span className="absolute h-3.5 w-px bg-current motion-safe:transition-transform group-aria-expanded:scale-y-0" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel
                id={`faq-${id}-answer`}
                className="h-(--accordion-panel-height) overflow-hidden data-ending-style:h-0 data-starting-style:h-0 motion-safe:transition-[height] motion-safe:duration-200 motion-safe:ease-out"
              >
                <p className="max-w-[63ch] pt-1 pr-3 pb-5 text-base leading-relaxed text-[#5D777B] sm:pr-9">
                  {answer}
                </p>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
