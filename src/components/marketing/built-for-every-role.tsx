"use client";

import { Tabs } from "@base-ui/react/tabs";
import { Inter } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });

const roles = [
  {
    id: "admin",
    title: "Admin",
    description: "Set up the delivery operation and give each team the access it needs.",
    responsibilities: [
      "Manage users, roles, and permissions",
      "Configure service types, zones, and proof rules",
      "Review performance reports and audit activity",
    ],
    alt: "An operations worker checks stock beside warehouse shelves.",
  },
  {
    id: "dispatcher",
    title: "Dispatcher",
    description: "Keep orders moving when plans change, from the ready queue through the last handoff.",
    responsibilities: [
      "Review orders ready for dispatch",
      "Assign deliveries to available drivers",
      "Monitor progress and respond to exceptions",
    ],
    alt: "A worker reviews parcel paperwork at a desk in a dispatch workspace.",
  },
  {
    id: "driver",
    title: "Driver",
    description: "See what’s next on the route and record each handoff as it happens.",
    responsibilities: [
      "Review and accept delivery assignments",
      "Update pickup and delivery status",
      "Record delivery attempts and capture proof",
    ],
    alt: "A courier sorts parcels at the back of a delivery van.",
  },
  {
    id: "customer",
    title: "Customer",
    description: "Follow a parcel from dispatch to the door and find past deliveries in one place.",
    responsibilities: [
      "Track delivery progress and status updates",
      "Manage saved delivery addresses",
      "Review delivery history and get help",
    ],
    alt: "A customer receives a parcel from a courier at her doorway.",
  },
  {
    id: "support",
    title: "Customer Support",
    description: "Answer delivery questions with the order history and proof of delivery in view.",
    responsibilities: [
      "Look up orders and recent status changes",
      "Check delivery attempts and available proof",
      "Use order details to resolve customer inquiries",
    ],
    alt: "A support specialist listens through a headset at her workstation.",
  },
];

export function BuiltForEveryRoleSection() {
  return (
    <section
      id="built-for-every-role"
      aria-labelledby="built-for-every-role-heading"
      className={`${inter.className} bg-[#0F393B] text-white`}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 xl:px-16 xl:py-24">
        <p className="text-xs font-semibold tracking-[0.12em] text-[#26CFBB] uppercase">
          Built for every role
        </p>
        <h2
          id="built-for-every-role-heading"
          className="mt-4 max-w-[46rem] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.052em] text-balance"
        >
          Different roles.{" "}
          <span className="lg:block">One connected operation.</span>
        </h2>

        <Tabs.Root defaultValue="admin" className="mt-8 sm:mt-10">
          <div className="overflow-x-auto border-b border-[#B4C7CA]/30 [scrollbar-color:#5D777B_#0F393B] [scrollbar-width:thin]">
            <Tabs.List
              aria-label="Delivery roles"
              className="relative flex min-w-max gap-1 sm:gap-6"
            >
              {roles.map(({ id, title }) => (
                <Tabs.Tab
                  key={id}
                  value={id}
                  className="flex min-h-12 shrink-0 cursor-pointer items-center px-2 text-sm font-medium whitespace-nowrap text-[#B4C7CA] transition-colors outline-none hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#26CFBB] data-active:text-[#26CFBB] sm:px-2.5 sm:text-base"
                >
                  {title}
                </Tabs.Tab>
              ))}
              <Tabs.Indicator className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) bg-[#26CFBB] motion-safe:transition-[translate,width] motion-safe:duration-200 motion-safe:ease-out" />
            </Tabs.List>
          </div>

          <div className="mt-8 grid sm:mt-10">
            {roles.map(({ id, title, description, responsibilities, alt }) => (
              <Tabs.Panel
                key={id}
                value={id}
                className="col-start-1 row-start-1 grid items-center gap-8 outline-none focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#26CFBB] motion-safe:transition-opacity motion-safe:duration-200 motion-safe:data-ending-style:opacity-0 motion-safe:data-starting-style:opacity-0 lg:grid-cols-[minmax(0,44fr)_minmax(0,56fr)] xl:gap-16"
              >
                <div className="max-w-[28rem]">
                  <h3 className="text-[clamp(1.875rem,3.5vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.04em]">
                    {title}
                  </h3>
                  <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-[#B4C7CA] sm:text-lg">
                    {description}
                  </p>
                  <ul role="list" className="mt-6 space-y-3.5">
                    {responsibilities.map((responsibility) => (
                      <li key={responsibility} className="flex items-baseline gap-3 text-base leading-relaxed">
                        <span aria-hidden="true" className="relative -top-0.5 size-1.5 shrink-0 rounded-full bg-[#26CFBB]" />
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative aspect-[8/5] overflow-hidden rounded-xs bg-[#0D6366]">
                  <Image
                    src={`/marketing/roles/${id}.webp`}
                    alt={alt}
                    fill
                    sizes="(min-width: 1440px) 699px, (min-width: 1280px) calc(56vw - 108px), (min-width: 1024px) calc(56vw - 63px), (min-width: 640px) calc(100vw - 80px), calc(100vw - 40px)"
                    className="object-cover"
                  />
                </div>
              </Tabs.Panel>
            ))}
          </div>
        </Tabs.Root>
      </div>
    </section>
  );
}
