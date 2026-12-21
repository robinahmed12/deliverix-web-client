import type { ReactNode } from "react";
import { cookies } from "next/headers";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export async function CustomerPortalLink({
  href,
  children,
}: {
  href: "/portal/orders" | "/portal/support";
  children: ReactNode;
}) {
  const cookieStore = await cookies();
  const hasSession = cookieStore.has("access_token") || cookieStore.has("refresh_token");

  return (
    <Button
      asChild
      className="h-12 rounded bg-[#26CFBB] px-5 font-semibold text-[#0F393B] hover:bg-[#B4C7CA] focus-visible:ring-[#0D6366]"
    >
      <Link href={hasSession ? href : { pathname: "/login", query: { next: href } }} prefetch={false}>
        {children}
      </Link>
    </Button>
  );
}
