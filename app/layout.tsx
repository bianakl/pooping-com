import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "pooping.com — Everyone does it.",
  description: "The internet's home for #2. Health, humor, gear, and community for every bathroom moment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white">
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10 py-8 text-center text-sm text-white/40">
          <p>© 2026 pooping.com — Everyone does it.</p>
          <p className="mt-1">
            <a href="/adults" className="hover:text-white/60 transition-colors">18+ Section</a>
            {" · "}
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            {" · "}
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
          </p>
        </footer>
      </body>
    </html>
  );
}
