"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  mfaVerifySchema,
  type LoginInput,
  type MfaVerifyInput,
} from "@/features/auth/schemas";
import { login, verifyMfa } from "@/features/auth/api";
import { messageFor } from "@/lib/api/errors";
import { safeRedirectTarget } from "@/lib/auth/redirect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { DemoAccountsPicker } from "./demo-accounts-picker";
import type { DemoAccount } from "./demo-accounts";

type Step = "credentials" | "mfa";

const fieldStyle =
  "h-12 rounded-md border-[#0D6366]/30 bg-white px-3.5 text-base text-[#0F393B] shadow-none placeholder:text-[#0D6366]/70 focus-visible:border-[#0D6366] focus-visible:ring-2 focus-visible:ring-[#26CFBB] aria-invalid:border-[#0D6366]";
const submitStyle =
  "h-12 w-full rounded-md bg-[#26CFBB] text-[15px] font-semibold text-[#0F393B] shadow-none hover:bg-[#26CFBB]/80 focus-visible:border-[#0D6366] focus-visible:ring-[#0D6366]";
const linkStyle =
  "rounded-xs text-sm font-semibold text-[#0D6366] underline-offset-4 hover:text-[#0F393B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0D6366]";

/**
 * Login + MFA verification (AUTH-004). Handles the two-step MFA challenge
 * served by the backend and redirects to the next destination on success.
 */
export function LoginForm({
  next,
  demoAccounts,
}: {
  next?: string;
  demoAccounts?: readonly DemoAccount[];
}) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("credentials");
  const [mfaToken, setMfaToken] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const credentialsForm = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const mfaForm = useForm<MfaVerifyInput>({
    resolver: zodResolver(mfaVerifySchema),
    defaultValues: { code: "" },
  });

  async function handleCredentialSubmit(values: LoginInput) {
    setServerError(null);
    setIsPending(true);
    try {
      const result = await login(values.email, values.password);
      if ("mfaRequired" in result) {
        setShowPassword(false);
        setMfaToken(result.mfaToken);
        setStep("mfa");
        mfaForm.reset();
        return;
      }
      router.push(safeRedirectTarget(next, "/dashboard"));
      router.refresh();
    } catch (error) {
      setServerError(messageFor(error, "Sign in failed. Please try again."));
    } finally {
      setIsPending(false);
    }
  }

  async function handleMfaSubmit(values: MfaVerifyInput) {
    if (!mfaToken) return;
    setServerError(null);
    setIsPending(true);
    try {
      await verifyMfa(mfaToken, values.code);
      router.push(safeRedirectTarget(next, "/dashboard"));
      router.refresh();
    } catch (error) {
      setServerError(
        messageFor(error, "Verification failed. Please try again."),
      );
    } finally {
      setIsPending(false);
    }
  }

  function handleDemoSelect(account: DemoAccount) {
    credentialsForm.setValue("email", account.email, { shouldValidate: true });
    credentialsForm.setValue("password", account.password, {
      shouldValidate: true,
    });
  }

  return (
    <>
      {serverError && (
        <Alert className="mb-5 rounded-md border-[#0D6366]/35 bg-[#26CFBB]/10 text-[#0F393B]">
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      )}

      {step === "credentials" ? (
        <Form {...credentialsForm}>
          <form
            onSubmit={credentialsForm.handleSubmit(handleCredentialSubmit)}
            className="space-y-5"
          >
            <FormField
              control={credentialsForm.control}
              name="email"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel htmlFor="login-email" className="block font-semibold text-[#0F393B]">Email</FormLabel>
                  <FormControl
                    id="login-email"
                    aria-describedby={fieldState.error ? "login-email-error" : undefined}
                  >
                    <Input
                      placeholder="you@company.com"
                      type="email"
                      autoComplete="email"
                      disabled={isPending}
                      className={fieldStyle}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage id="login-email-error" className="text-[#0D6366]" />
                </FormItem>
              )}
            />
            <FormField
              control={credentialsForm.control}
              name="password"
              render={({ field, fieldState }) => (
                <FormItem>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2">
                    <FormLabel htmlFor="login-password" className="font-semibold text-[#0F393B]">Password</FormLabel>
                    <Link href="/forgot-password" className={linkStyle}>
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <FormControl
                      id="login-password"
                      aria-describedby={fieldState.error ? "login-password-error" : undefined}
                    >
                      <Input
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        disabled={isPending}
                        className={`${fieldStyle} pr-13 [&::-ms-reveal]:hidden`}
                        {...field}
                      />
                    </FormControl>
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((visible) => !visible)}
                      disabled={isPending}
                      className="absolute top-0.5 right-0.5 grid size-11 cursor-pointer place-items-center rounded-sm text-[#0D6366] hover:bg-[#26CFBB]/12 hover:text-[#0F393B] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0D6366] disabled:cursor-default disabled:opacity-60"
                    >
                      {showPassword ? <EyeOff aria-hidden="true" className="size-[18px]" /> : <Eye aria-hidden="true" className="size-[18px]" />}
                    </button>
                  </div>
                  <FormMessage id="login-password-error" className="text-[#0D6366]" />
                </FormItem>
              )}
            />
            <Button type="submit" className={submitStyle} disabled={isPending}>
              {isPending ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </Form>
      ) : (
        <Form {...mfaForm}>
          <form
            onSubmit={mfaForm.handleSubmit(handleMfaSubmit)}
            className="space-y-5"
          >
            <p className="text-sm text-[#0D6366]">
              Enter the 6-digit code from your authenticator app.
            </p>
            <FormField
              control={mfaForm.control}
              name="code"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel htmlFor="login-code" className="block font-semibold text-[#0F393B]">Verification code</FormLabel>
                  <FormControl
                    id="login-code"
                    aria-describedby={fieldState.error ? "login-code-error" : undefined}
                  >
                    <Input
                      placeholder="123456"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      disabled={isPending}
                      className={fieldStyle}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage id="login-code-error" className="text-[#0D6366]" />
                </FormItem>
              )}
            />
            <Button type="submit" className={submitStyle} disabled={isPending}>
              {isPending ? "Verifying..." : "Verify"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="h-11 w-full rounded-md bg-white text-[#0D6366] hover:bg-[#26CFBB]/15 hover:text-[#0F393B] focus-visible:ring-[#0D6366]"
              onClick={() => {
                setStep("credentials");
                setMfaToken(null);
                setServerError(null);
              }}
              disabled={isPending}
            >
              Back to login
            </Button>
          </form>
        </Form>
      )}

      {step === "credentials" && demoAccounts && demoAccounts.length > 0 && (
        <div className="mt-6 border-t border-[#0D6366]/20 pt-5">
          <DemoAccountsPicker accounts={demoAccounts} onSelect={handleDemoSelect} disabled={isPending} />
        </div>
      )}
      {step === "mfa" && (
        <div className="mt-5 text-center">
          <Link href="/forgot-password" className={linkStyle}>Forgot password?</Link>
        </div>
      )}
    </>
  );
}
