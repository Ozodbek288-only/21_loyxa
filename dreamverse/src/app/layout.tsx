import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DreamProvider } from "@/context/DreamContext";
import { Navbar } from "@/components/Navbar";
import { DreamDetailModal } from "@/components/DreamDetailModal";
import { AuthModal } from "@/components/AuthModal";
import { CursorTrail } from "@/components/CursorTrail";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DREAMVERSE — Every Dream Is a Star",
  description:
    "Publish your personal dreams as glowing stars in an interactive virtual galaxy. Explore, like, and discover dreams from around the world.",
  keywords: ["dreams", "interactive galaxy", "inspiration", "cosmos", "wish universe"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-[#070510] text-white antialiased`}>
        <DreamProvider>
          <CursorTrail />
          <div className="relative z-20 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-white/10 bg-[#070510]/90 py-8 text-center text-xs text-zinc-500">
              <p className="tracking-widest uppercase text-zinc-400 mb-1">
                DREAMVERSE — Every dream is a star.
              </p>
              <p>Built for dreamers across the cosmos.</p>
            </footer>
          </div>
          <DreamDetailModal />
          <AuthModal />
        </DreamProvider>
      </body>
    </html>
  );
}
