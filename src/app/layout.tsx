import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Immanuel Tampubolon — Software Engineer & AI",
  description: "Portfolio of Immanuel Tampubolon",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark scroll-smooth">
      <body className="text-slate-100 antialiased selection:bg-cyan-500 selection:text-black min-h-screen">
        {children}
      </body>
    </html>
  );
}