import type { ReactNode } from "react";

export function MarketingPageIntro({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 xl:px-16 xl:py-24">
      <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] font-bold tracking-[-0.052em]">
        {title}
      </h1>
      <p className="mt-5 max-w-[45ch] text-base leading-relaxed text-[#5D777B] sm:text-lg">
        {description}
      </p>
      {children && <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">{children}</div>}
    </section>
  );
}
