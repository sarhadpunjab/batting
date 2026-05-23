import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-kanit",
});

export const metadata: Metadata = {
  title: "Jack -- 3D Creator",
  description: "3D Creator portfolio landing page for Jack",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${kanit.variable} bg-[#0C0C0C]`}>
      <body
        className="font-kanit text-[#D7E2EA] bg-[#0C0C0C] antialiased"
        suppressHydrationWarning
      >
        <main className="overflow-x-clip bg-[#0C0C0C] min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
