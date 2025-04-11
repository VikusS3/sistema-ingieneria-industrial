import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "sonner";
import { Suspense } from "react";
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Sistema de Gestión de Facultad de Ingeniería Industrial",
  description: "Sistema de gestión de la Facultad de Ingeniería Industrial",
  creator: "Facultad de Ingeniería Industrial",
  publisher: "Facultad de Ingeniería Industrial",
  authors: [
    { name: "Facultad de Ingeniería Industrial Unidad PostGrado" },
    { name: "Universidad Nacional Mayor de San Marcos" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <Suspense fallback={null}>
            <Toaster
              position="top-center"
              richColors
              expand={true}
              closeButton
            />
            {children}
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
