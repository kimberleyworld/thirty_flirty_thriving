import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My 30th Birthday!",
  description: "You're invited to a PowerPoint party.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
