import localFont from "next/font/local";

export const fontHeading = localFont({
  src: "../assets/fonts/xanthousy.otf",
  variable: "--font-heading",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});