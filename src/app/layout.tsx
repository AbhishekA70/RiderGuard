import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import Providers from "./providers";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });
export const metadata: Metadata = { title: "RiderGuard — Smart Ride Protection", description: "Motorcycle security, GPS tracking, dashcam & crash alert demo" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
        <Toaster richColors position="top-right" toastOptions={{ style: { background: "rgba(11,16,32,.92)", border: "1px solid rgba(255,255,255,.14)", color: "#F7F9FC", backdropFilter: "blur(12px)" } }} />
      </body>
    </html>
  );
}
