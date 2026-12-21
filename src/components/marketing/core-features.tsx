import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const features = [
  {
    image: "order-management",
    title: "Order Management",
    description:
      "Create and organize orders, with pickup details, drop-off instructions, and delivery status in one place.",
  },
  {
    image: "dispatch",
    title: "Dispatch & Driver Assignment",
    description:
      "See what’s ready to go, assign deliveries to available drivers, and adjust assignments as plans change.",
  },
  {
    image: "delivery-tracking",
    title: "Delivery Tracking",
    description:
      "Follow active deliveries in real time and see what’s picked up, on the way, or already delivered.",
  },
  {
    image: "driver-and-fleet-management",
    title: "Driver & Fleet Management",
    description:
      "Manage driver profiles, keep vehicle records current, and see which drivers are assigned to each vehicle.",
  },
  {
    image: "proof-of-delivery",
    title: "Proof of Delivery",
    description:
      "Capture photos or signatures at the doorstep and keep the proof with the delivery record.",
  },
  {
    image: "notifications",
    title: "Notifications",
    description:
      "Keep up with new assignments, delivery milestones, and exceptions as they happen.",
  },
];

export function CoreFeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="core-features-heading"
      className={`${inter.className} bg-white text-[#0F393B]`}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 xl:px-16 xl:py-24">
        <h2
          id="core-features-heading"
          className="max-w-[48rem] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.052em] text-balance"
        >
          Everything you need to keep deliveries moving.
        </h2>

        <div className="mt-10 grid gap-x-10 gap-y-12 sm:mt-14 sm:grid-cols-2 sm:gap-y-16 lg:grid-cols-3 xl:gap-x-16">
          {features.map(({ image, title, description }) => (
            <article key={image}>
              <Image
                src={`/marketing/core-features/${image}.svg`}
                alt=""
                width={360}
                height={232}
                className="h-auto w-full max-w-[310px]"
              />
              <h3 className="mt-5 text-xl leading-tight font-semibold tracking-[-0.025em] sm:text-2xl">
                {title}
              </h3>
              <p className="mt-3 max-w-[34ch] text-base leading-relaxed text-[#5D777B]">
                {description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
