import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { Logo } from "@/components/shared/logo";
import { DEMO_ACCOUNTS } from "./demo-accounts";
import { LoginForm } from "./login-form";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = { title: "Sign In" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { next } = await searchParams;
  const demoEnabled =
    process.env.NODE_ENV === "development" ||
    process.env.DELIVERIX_DEMO_MODE === "true";

  return (
    <main className={`${inter.className} grid min-h-svh bg-white text-[#0F393B] lg:grid-cols-2`}>
      <aside className="relative isolate flex min-h-[17rem] flex-col justify-end overflow-hidden bg-[#0F393B] text-white sm:min-h-[22rem] lg:sticky lg:top-0 lg:h-svh lg:self-start">
        <Image
          src="/login/driver-loading-parcels.webp"
          alt="A delivery driver stacks cardboard parcels in the back of a van."
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="-z-10 object-cover object-[center_52%] lg:object-[center_45%]"
        />
        <div className="bg-[#0F393B] px-6 py-5 sm:px-10 lg:py-8 xl:px-16">
          <Link
            href="/"
            className="inline-flex items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26CFBB]"
          >
            <Logo background="dark" />
          </Link>
          <p className="mt-3 text-[clamp(1.4rem,3.5vw,3rem)] leading-[1.08] font-semibold tracking-[-0.045em] lg:mt-5">
            Every handoff counts.
          </p>
        </div>
      </aside>

      <section aria-labelledby="login-heading" className="flex items-center justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-12 xl:px-16">
        <div className="w-full max-w-[25rem]">
          <div className="mb-8 sm:mb-10">
            <h1 id="login-heading" className="text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.055em]">
              Welcome back
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#0D6366]">
              Sign in to your Deliverix account.
            </p>
          </div>
          <LoginForm
            next={typeof next === "string" ? next : undefined}
            demoAccounts={demoEnabled ? DEMO_ACCOUNTS : undefined}
          />
        </div>
      </section>
    </main>
  );
}
