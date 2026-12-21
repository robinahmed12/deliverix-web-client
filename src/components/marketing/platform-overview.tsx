import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export function PlatformOverviewSection() {
  return (
    <section
      id="platform-overview"
      aria-labelledby="platform-overview-heading"
      className={`${inter.className} bg-white text-[#0F393B]`}
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 py-16 sm:gap-12 sm:px-10 sm:py-20 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] xl:gap-20 xl:px-16 xl:py-24">
        <div className="max-w-[32rem] lg:col-start-2 lg:row-start-1">
          <h2
            id="platform-overview-heading"
            className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.052em]"
          >
            One platform.{" "}
            <span className="block text-balance">
              Your entire delivery operation.
            </span>
          </h2>

          <p className="mt-6 max-w-[26rem] text-base leading-relaxed text-[#5D777B] sm:text-lg">
            Create an order, assign a driver, and follow the parcel from pickup
            to your customer’s door. Every handoff stays connected in Deliverix.
          </p>
        </div>

        <Image
          src="/marketing/delivery-journey.svg"
          alt="A mint route connects a merchant creating an order, a dispatcher coordinating a route, a driver collecting a parcel, and a customer receiving it at their door."
          width={640}
          height={475}
          className="mx-auto h-auto w-full max-w-[640px] lg:col-start-1 lg:row-start-1"
        />
      </div>
    </section>
  );
}
