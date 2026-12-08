import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { auth } from "@/auth";
import { siteConfig } from "@/config/site-config";
import { AuthFormSkeleton } from "@/features/auth/components/auth-form-skeleton";
import { OAuthButtons } from "@/features/auth/components/oauth-buttons";
import { SignUpForm } from "@/features/auth/components/sign-up-form";
import { getSafeRedirect } from "@/features/auth/lib/safe-redirect";

export const metadata: Metadata = {
  title: "Create account",
  description: `Join ${siteConfig.properName} and get ${siteConfig.welcomeOffer.discountPercent}% off your first order.`,
};

type Props = { searchParams: Promise<{ callbackUrl?: string }> };

// Static shell: prerendered instantly
export default function SignUpPage({ searchParams }: Props) {
  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="font-semibold text-3xl">Create your account</h1>
        <p className="text-sm text-muted-foreground">
          Sign up and get {siteConfig.welcomeOffer.discountPercent}% off your
          first order.
        </p>
      </div>

      <Suspense fallback={<AuthFormSkeleton fields={4} />}>
        <SignUpContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

// Dynamic part: streams in
async function SignUpContent({ searchParams }: Props) {
  const { callbackUrl } = await searchParams;
  const redirectTo = getSafeRedirect(callbackUrl);

  const session = await auth();
  if (session?.user) redirect(redirectTo);

  const signInHref =
    redirectTo === "/"
      ? "/sign-in"
      : `/sign-in?callbackUrl=${encodeURIComponent(redirectTo)}`;

  return (
    <div className="space-y-6">
      <OAuthButtons redirectTo={redirectTo} />

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or sign up with email
        <span className="h-px flex-1 bg-border" />
      </div>

      <SignUpForm callbackUrl={redirectTo} />

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={signInHref}
          className="font-medium text-foreground underline underline-offset-4"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
