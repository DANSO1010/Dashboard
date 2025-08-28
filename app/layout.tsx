import type { Metadata } from "next";
import "./globals.css";

import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

import "./globals.css";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Next 15 + Tailwind + PrimeReact + GSAP",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="min-h-dvh bg-slate-950 text-white selection:bg-fuchsia-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
