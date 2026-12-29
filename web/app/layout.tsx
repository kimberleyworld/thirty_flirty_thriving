import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kimberley's 30th Birthday!",
  description: "You're invited. This is the invite. Click to open.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
