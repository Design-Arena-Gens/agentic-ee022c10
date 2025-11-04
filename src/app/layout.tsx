import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photon Scout | Intelligent Photographer Dashboard",
  description:
    "AI-assisted dashboard that curates your best frames, aligns with client briefs, and accelerates delivery."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
