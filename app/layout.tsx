import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/lib/providers";
import Navigation from "@/components/Navigation";
import EditModeBar from "@/components/editable/EditModeBar";

export const metadata: Metadata = {
  title: "Schüler Union Bayern — Die Stimme junger Politik",
  description:
    "Schüler Union Bayern: Die größte überparteiliche Schülerorganisation Bayerns. Werde Mitglied, gestalte mit, verändere etwas.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="dark">
      <body className="bg-black text-ink-100 font-sans antialiased min-h-screen">
        <Providers>
          <Navigation />
          <main className="relative">{children}</main>
          <EditModeBar />
        </Providers>
      </body>
    </html>
  );
}
