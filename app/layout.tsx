import type { Metadata } from "next";
import { AppBackground } from "@/components/layout/AppBackground";
import { SessionProvider } from "@/components/providers/SessionProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "1Confirmed — GITEX",
  description: "WhatsApp & AI automations — booth experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full dark antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SessionProvider>
          <AppBackground />
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
