import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { auth } from "@/auth";
import { AuthFormSkeleton } from "@/features/auth/components/auth-form-skeleton";
import { OAuthButtons } from "@/features/auth/components/oauth-buttons";
import { SignInForm } from "@/features/auth/components/sign-in-form";
import { getSafeRedirect } from "@/features/auth/lib/safe-redirect";

export const metadata: Metadata = { title: "Sign in" };

type Props = { searchParams: Promise<{ callbackUrl?: string }> };

export default function SignInPage({ searchParams }: Props) {
  return (
    <div className="space-y-6">
      <h1 className="text-center font-semibold text-3xl">Welcome back</h1>

      <Suspense fallback={<AuthFormSkeleton fields={2} />}>
        <SignInContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function SignInContent({ searchParams }: Props) {
  const { callbackUrl } = await searchParams;
  const redirectTo = getSafeRedirect(callbackUrl);

  const session = await auth();
  if (session?.user) redirect(redirectTo);

  const signUpHref =
    redirectTo === "/"
      ? "/sign-up"
      : `/sign-up?callbackUrl=${encodeURIComponent(redirectTo)}`;

  return (
    <div className="space-y-6">
      <OAuthButtons redirectTo={redirectTo} />

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>

      <SignInForm callbackUrl={redirectTo} />

      <p className="text-center text-sm text-muted-foreground">
        New here?{" "}
        <Link href={signUpHref} className="font-medium text-foreground underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </div>
  );
}