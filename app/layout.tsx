import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hendrixejegi.vercel.app"),
  title: { default: "Hendrix Ejegi | Frontend Developer", template: "%s | Hendrix Ejegi" },
  description: "Frontend developer building responsive interfaces with React, Next.js, and TypeScript.",
  openGraph: {
    siteName: "Hendrix Ejegi",
    title: "Hendrix Ejegi | Frontend Developer",
    description: "Selected frontend work, including the QuizPop case study.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
