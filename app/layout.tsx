import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KidSpace 🌈 – Learn, Sing & Grow!",
  description: "The magical learning world made just for kids!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}