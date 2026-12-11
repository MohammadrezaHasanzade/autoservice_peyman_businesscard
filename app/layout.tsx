import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { userInfo } from "@/config/conf";
import InstallPWA from "@/components/pwa/InstallPWA";
import { SpeedInsights } from "@vercel/speed-insights/next"

const vazirmatn = localFont({
  src: "../public/fonts/vazirmatn/Vazirmatn-Regular.ttf",
  variable: "--font-vazirmatn",
  display: "swap",
  weight: "400",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "اتوسرویس پیمان",
    template: "%s | اتوسرویس مکانیکی پیمان",
  },
  description: "اتوسرویس و مکانیکی خودرو پیمان",
  keywords: `${userInfo.keywords}`,
  applicationName: `${userInfo.tab_title}`,
  appleWebApp: {
    capable: true,
    title: `${userInfo.tab_title}`,
    statusBarStyle: "default",
  },
  authors: [
    {
      name: "mr_ROBOT",
    },
  ],

  creator: "mr_ROBOT",

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: `${userInfo.tab_title}`,
    url: "process.env.NEXT_PUBLIC_SITE_URL",
    title: `${userInfo.tab_title}`,
    description: `${userInfo.description}`,
  },

  twitter: {
    card: "summary_large_image",
    title: `${userInfo.tab_title}`,
    description: `${userInfo.description}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} antialiased`}>
      <body className="flex h-screen flex-col overflow-hidden select-none">
        <SpeedInsights/>
        <InstallPWA/>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
