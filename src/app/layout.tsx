import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { SettingsProvider } from "@/components/providers/SettingsProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CSSQuest - เรียน CSS ผ่านเกมปริศนา",
  description:
    "เกมสนุกสำหรับเรียนรู้ CSS ผ่านโจทย์ท้าทาย เรียนรู้ Flexbox, Grid, การจัดตำแหน่ง และอื่นๆ!",
  keywords: [
    "CSS",
    "เรียน CSS",
    "เกม CSS",
    "CSS puzzle",
    "พัฒนาเว็บ",
    "เกมเขียนโค้ด",
  ],
  authors: [{ name: "CSSQuest Team" }],
  openGraph: {
    title: "CSSQuest - เรียน CSS ผ่านเกมปริศนา",
    description: "เรียนรู้ CSS ผ่านโจทย์สนุกๆ และท้าทาย",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="dark">
      <body
        suppressHydrationWarning
        className={`${notoSansThai.variable} ${inter.variable} ${jetbrainsMono.variable} font-thai antialiased min-h-screen`}
      >
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
