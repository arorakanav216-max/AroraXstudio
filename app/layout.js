import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "AroraX Studio | Kanav Arora",
  description: "Immersive 3D creative portfolio for Kanav Arora and AroraX Studio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${inter.variable}`}>
        <CustomCursor />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
