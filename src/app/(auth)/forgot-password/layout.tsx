import type { ReactNode } from "react";
import { AuthShell } from "@/components/shared/auth-shell";

export default function ForgotPasswordLayout({ children }: { children: ReactNode }) {
  return <AuthShell>{children}</AuthShell>;
}
