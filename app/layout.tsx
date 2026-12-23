import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "../lib/site";
import "./globals.css";
import SnakeBackground from "../components/SnakeBackground";

export const metadata: Metadata = {
  title: "NovaLabs Tech",
  description: "developer portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ position: 'relative' }}>
        <SnakeBackground />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <header style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Image src="/logo.png" alt="Logo" width={50} height={50} />
            <nav style={{ display: 'flex', gap: '20px' }}>
              <Link href="/" className="label"><span className="accent">01.</span> home</Link>
              <Link href="/projects" className="label"><span className="accent">02.</span> projects</Link>
              <Link href="/contact" className="label"><span className="accent">03.</span> contact</Link>
            </nav>
          </header>

          <main style={{ padding: '20px' }}>{children}</main>

          {site.xHandle && (
            <div style={{ position: 'fixed', bottom: '20px', left: '20px' }} className="desktop-only">
              <Link href={`https://x.com/${site.xHandle}`} target="_blank" className="accent">X</Link>
            </div>
          )}
          {site.email && (
            <div style={{ position: 'fixed', bottom: '20px', right: '20px', writingMode: 'vertical-rl' }} className="desktop-only">
              <a href={`mailto:${site.email}`} className="accent">{site.email}</a>
            </div>
          )}
        </div>
      </body>
    </html>
  );
}
