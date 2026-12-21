import Image from "next/image";
import { Inter } from "next/font/google";
import { ChevronRight } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

const steps = [
  {
    image: "create-an-order",
    alt: "An operations employee works at a computer beside packed orders.",
    title: "Create an Order",
    description: "Enter the pickup, drop-off, and parcel details in one order.",
  },
  {
    image: "assign-a-driver",
    alt: "Two delivery workers talk beside the open doors of a van.",
    title: "Assign a Driver",
    description: "Dispatch the order to an available driver, who accepts the assignment.",
  },
  {
    image: "courier-checking-delivery-updates",
    alt: "A courier checks a smartphone while carrying two parcels.",
    title: "Pick Up & Track",
    description: "The driver collects the parcel while your team follows its progress in real time.",
  },
  {
    image: "complete-delivery",
    alt: "A recipient signs a delivery form while holding the parcel at the door.",
    title: "Complete Delivery",
    description: "The driver hands over the parcel and saves a photo or signature as proof.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className={`${inter.className} bg-[color-mix(in_srgb,#B4C7CA_22%,white)] text-[#0F393B]`}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 xl:px-16 xl:py-24">
        <h2
          id="how-it-works-heading"
          className="max-w-[48rem] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.052em] text-balance"
        >
          From order creation to doorstep.
        </h2>

        <ol
          role="list"
          className="mt-10 grid gap-x-7 gap-y-10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map(({ image, alt, title, description }, index) => (
            <li
              key={image}
              className="group relative grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-4 sm:block"
            >
              <div aria-hidden="true" className="flex items-center">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#26CFBB] text-xs font-bold tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < steps.length - 1 && (
                  <>
                    <span className="absolute top-11 -bottom-7 left-[15.5px] w-px bg-[#B4C7CA] sm:hidden" />
                    <span className="absolute top-4 -right-4 left-11 hidden -translate-y-1/2 items-center text-[#0D6366] sm:flex sm:max-lg:group-even:hidden">
                      <span className="h-px flex-1 bg-[#B4C7CA]" />
                      <ChevronRight className="size-3.5 shrink-0" strokeWidth={1.5} />
                    </span>
                  </>
                )}
              </div>

              <div className="sm:mt-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xs bg-[#B4C7CA]">
                  <Image
                    src={`/marketing/how-it-works/${image}.webp`}
                    alt={alt}
                    fill
                    sizes="(min-width: 1440px) 307px, (min-width: 1280px) calc(25vw - 53px), (min-width: 1024px) calc(25vw - 41px), (min-width: 640px) calc(50vw - 54px), calc(100vw - 88px)"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-5 text-xl leading-tight font-semibold tracking-[-0.025em] xl:text-2xl">
                  {title}
                </h3>
                <p className="mt-2.5 max-w-[31ch] text-base leading-relaxed text-[#0F393B]/80">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
