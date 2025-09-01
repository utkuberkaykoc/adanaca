import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adana Lehçesi Sözlüğü",
  description: "Adana yöresine ait kelimeleri keşfedin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body style={{ 
        margin: 0, 
        padding: 0,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
      }}>
        {children}
      </body>
    </html>
  );
}