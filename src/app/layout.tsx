import type { Metadata } from "next";
import { Outfit, Russo_One } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const russoOne = Russo_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NITRO | 3D Animated Energy Drink Experience",
  description:
    "Interactive 3D-animated NITRO Energy Drink showcase crafted in Next.js, TypeScript, Tailwind CSS, and Framer Motion for Ontenet Digital Ltd.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${russoOne.variable}`}>
      <body className="min-h-dvh bg-black text-white antialiased selection:bg-[#E0E600] selection:text-black">
        {children}
      </body>
    </html>
  );
}
