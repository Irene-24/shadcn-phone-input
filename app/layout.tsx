import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Custom Phone Input Component with Shadcn UI",
  description: "Created with Next.js 14, Shadcn UI, and libphonenumber-js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
