import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import Header from "@/components/shared/Header/Header";
import clsx from "clsx";

const vazirmatn = Vazirmatn({
  subsets: ["latin", "arabic"],
});

export const metadata: Metadata = {
  title: "هوش مصنوعی | ساخت چت‌بات",
  description: "پلتفرم ساخت چت‌بات هوشمند",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={clsx(
          vazirmatn.className,
          "grid grid-rows-[auto_1fr]  min-h-screen max-w-7xl mx-auto w-full px-4 md:px-6 lg:px-8",
        )}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
