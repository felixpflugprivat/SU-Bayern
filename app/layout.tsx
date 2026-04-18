import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PflugGroup — Die Enterprise-Revolution. Alles in einem.",
  description:
    "PflugGroup vereint ERP, Betriebssystem und integrierte Suite in einem einzigen, fließenden Ökosystem. Das vollständige Werkzeug für moderne Unternehmen.",
  metadataBase: new URL("https://pfluggroup.com"),
  openGraph: {
    title: "PflugGroup — Die Enterprise-Revolution",
    description:
      "Ein Ökosystem. Ein Betriebssystem. Eine Suite. Ein ERP.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className="dark">
      <body className="bg-ink-950 text-white antialiased selection:bg-aurora-violet/40">
        {children}
      </body>
    </html>
  );
}
