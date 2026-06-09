import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://junsong.design"
  ),
  title: "Junsong Young | Designer Portfolio",
  description:
    "A static portfolio for an independent product and visual designer, featuring selected work, design method, capabilities, and contact.",
  openGraph: {
    title: "Junsong Young | Designer Portfolio",
    description:
      "Selected product, brand, and editorial design work from Junsong Young.",
    images: ["/assets/hero-board.png"],
    type: "website"
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f3ec"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
