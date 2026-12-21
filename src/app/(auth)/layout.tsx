import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Auth-group layout. Redirects already-signed-in users away from auth pages
 * they should not reach by self-navigation (login, register, forgot-password).
 *
 * Emailed links must render even when the browser holds session cookies —
 * an admin opening an invite link in a logged-in browser is the norm — so
 * those pages live in the `(public)` group instead.
 */
export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const hasSession =
    cookieStore.has("access_token") || cookieStore.has("refresh_token");
  if (hasSession) {
    redirect("/dashboard");
  }

  return children;
}
