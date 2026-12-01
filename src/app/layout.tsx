import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WAREVA Digital | Lançamento Oficial",
  description:
    "Conheça a WAREVA Digital. Tecnologia que conecta. Inovação que transforma.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}