import Link from "next/link";
import { Logo } from "@/components/shared/logo";

const linkStyle =
  "inline-flex min-h-8 w-fit items-center rounded-sm text-[#B4C7CA] transition-colors hover:text-[#26CFBB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26CFBB]";

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact Us" },
];

const resourceLinks = [
  { href: "/track-order", label: "Track Order" },
  { href: "/#delivery-pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/portal/support", label: "Support" },
];

const socialLinks = [
  { href: "https://www.linkedin.com/", label: "LinkedIn" },
  { href: "https://www.facebook.com/", label: "Facebook" },
  { href: "https://www.instagram.com/", label: "Instagram" },
];

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="font-semibold text-white">{title}</h2>
      <ul className="mt-3 text-sm" role="list">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={linkStyle}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function MarketingFooter() {
  const year = new Date().getUTCFullYear();

  return (
    <footer className="bg-(--marketing-dark-teal) text-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-12 sm:px-10 sm:pt-16 xl:px-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10 sm:gap-y-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-x-14">
          <div className="col-span-2 sm:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26CFBB]"
            >
              <Logo background="dark" />
            </Link>
            <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-[#B4C7CA] sm:text-base">
              One connected platform for orders, dispatch, and delivery tracking.
            </p>
          </div>

          <FooterLinks title="Company" links={companyLinks} />
          <FooterLinks title="Resources" links={resourceLinks} />

          <div className="col-span-2 sm:col-span-1">
            <h2 className="font-semibold">Contact</h2>
            <p className="mt-3 text-sm text-[#B4C7CA]">Sample contact details and social links</p>
            <address className="mt-2 space-y-1.5 text-sm not-italic text-[#B4C7CA]">
              <p>hello@deliverix.example</p>
              <p>+880 0000 000000</p>
            </address>
            <ul aria-label="Sample social links" role="list" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {socialLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={linkStyle}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#B4C7CA]/25 py-5 text-sm text-[#B4C7CA] sm:mt-12 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:py-6">
          <p className="py-1.5">© {year} Deliverix. All rights reserved.</p>
          <div className="flex flex-wrap items-start gap-x-6 gap-y-1">
            {["Privacy Policy", "Terms of Service"].map((label) => (
              <details key={label} name="footer-legal" className="min-w-0">
                <summary className={`${linkStyle} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                  {label}
                </summary>
                <p className="max-w-[27ch] py-1.5 leading-relaxed">
                  Sample placeholder for the published {label.toLowerCase()}.
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
