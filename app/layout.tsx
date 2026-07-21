import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Kumar — Senior Platform Software Engineer",
  description: "Multi-language SDKs, developer tooling, API platforms, and cloud-native systems by Dev Kumar.",
  openGraph: { title: "Dev Kumar — One API. Every developer.", description: "Senior Platform Software Engineer · SDKs · Developer Tools · OCI", images: ["og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
