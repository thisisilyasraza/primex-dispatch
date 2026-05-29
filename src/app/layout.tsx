import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Toaster } from "sonner";
import LiveActivityToasts from "@/components/LiveActivityToasts";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PrimeX Dispatch | We Give Carriers the Loads They Actually Want",
  description: "Stop wasting time on load boards. Our dispatchers listen to your needs and find loads that match your preferred rates, lanes, and schedule.",
  icons: {
    icon: "/Primex Logo.svg",
    apple: "/Primex Logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <LiveActivityToasts />
        <Toaster position="bottom-center" theme="dark" />
      </body>
    </html>
  );
}
