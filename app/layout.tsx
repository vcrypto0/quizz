import type { Metadata } from "next";
import { Inter, Source_Code_Pro } from "next/font/google";
import { RootProvider } from "./rootProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Crypto Quiz Challenge",
  description: "Test your knowledge of cryptocurrency, blockchain technology, and DeFi with our interactive quiz!",
  openGraph: {
    title: "Crypto Quiz Challenge",
    description: "Test your knowledge of cryptocurrency, blockchain technology, and DeFi with our interactive quiz!",
    images: [
      {
        url: "/sphere.svg",
        width: 1200,
        height: 630,
        alt: "Crypto Quiz Challenge",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crypto Quiz Challenge",
    description: "Test your knowledge of cryptocurrency, blockchain technology, and DeFi with our interactive quiz!",
    images: ["/sphere.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          property="fc:frame"
          content='{"version":"next","imageUrl":"https://quizz-delta-ten.vercel.app/sphere.svg","button":{"title":"Start Quiz","action":{"type":"launch_frame","name":"Crypto Quiz Challenge","url":"https://quizz-delta-ten.vercel.app","splashImageUrl":"https://quizz-delta-ten.vercel.app/sphere.svg","splashBackgroundColor":"#667eea"}}}'
        />
      </head>
      <body className={`${inter.variable} ${sourceCodePro.variable}`}>
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
