import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Four Root Digital — Premium Web Design & Development",
  description: "Premium web design & development for small businesses worldwide. We build digital presence that drives real growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="no-scroll">
        {children}
      </body>
    </html>
  );
}
