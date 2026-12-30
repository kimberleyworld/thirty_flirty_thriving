import type { Metadata, Viewport } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fff8e7",
};

export const metadata: Metadata = {
  title: "Kimberley's 30th Birthday!",
  description: "You're invited. This is the invite. Click to open.",
  manifest: `${basePath}/manifest.webmanifest`,
  appleWebApp: {
    capable: false,
    statusBarStyle: "default",
    title: "Kimberley's 30th",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
