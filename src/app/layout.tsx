import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediQueue – Smart Patient Queue Management",
  description: "Skip the wait, start your care journey. AI-powered hospital queue management.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
