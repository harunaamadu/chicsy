import { signIn } from "@/auth";
import { Button } from "@/components/ui/button";

import { type ComponentProps } from "react";

interface GoogleLogoProps extends ComponentProps<"svg"> {
  size?: number | string;
}

export function OAuthButtons({ redirectTo = "/" }: { redirectTo?: string }) {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("google", { redirectTo });
      }}
    >
      <Button type="submit" variant="outline" className="w-full py-5">
        <GoogleLogo className="mr-2" />
        Continue with Google
      </Button>
    </form>
  );
}

function GoogleLogo({ size = 24, className, ...props }: GoogleLogoProps) {
  return (
    <svg
      xmlns="http://w3.org"
      viewBox="0 0 25 25"
      width={size}
      height={size}
      className={className}
      {...props}
    >
      {/* Red - Top Arc */}
      <path
        fill="#EA4335"
        d="M12 5.04c1.87 0 3.55.64 4.88 1.91l3.65-3.65C18.32 1.21 15.39 0 12 0 7.35 0 3.37 2.67 1.43 6.56l4.22 3.27C6.64 6.89 9.1 5.04 12 5.04z"
      />
      {/* Blue - Right Bar & Extension */}
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.81-.07-1.59-.2-2.34H12v4.51h6.46c-.29 1.48-1.14 2.73-2.42 3.57l3.77 2.92c2.2-2.03 3.68-5.01 3.68-8.66z"
      />
      {/* Green - Bottom Arc */}
      <path
        fill="#34A853"
        d="M12 19.07c-2.9 0-5.36-1.85-6.35-4.43L1.41 17.9C3.35 21.79 7.33 24 12 24c3.39 0 6.47-1.11 8.71-3.13l-3.77-2.92c-1.24.83-2.82 1.32-4.94 1.32z"
      />
      {/* Yellow - Left Side */}
      <path
        fill="#FBBC05"
        d="M5.65 14.64A7.163 7.163 0 0 1 5.16 12c0-.93.17-1.83.49-2.67L1.43 6.56C.52 8.39 0 10.44 0 12s.52 3.61 1.43 5.44l4.22-3.27z"
      />
    </svg>
  );
}