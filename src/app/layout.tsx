import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Epic Edition Tours",
  description: "Epic Edition Tours Landing Page",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
