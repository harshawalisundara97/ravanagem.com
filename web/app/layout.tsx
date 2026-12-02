import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { AuthSessionProvider } from "@/components/AuthSessionProvider";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

export const metadata: Metadata = {
  title: "RavanaGems — verified gemstones, settled in USDT",
  description: "A global gemstone marketplace. Buy laboratory-certified stones with USDT escrow protection, or list and sell as a verified seller.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div
          style={{
            background: "var(--color-accent)",
            color: "#fff",
            fontSize: "11.5px",
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            textAlign: "center",
            padding: "7px 16px",
          }}
        >
          Demo preview — sample listings, no real payments or shipping
        </div>
        <AuthSessionProvider>{children}</AuthSessionProvider>
      </body>
    </html>
  );
}
