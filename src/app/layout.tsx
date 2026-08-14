import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CPEN 208 Student Management System",
  description: "Student management system for CPEN 208",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}