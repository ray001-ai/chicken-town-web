
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chicken Town | Swit U Mot, Swit U Lyf",
  description:
    "Welcome to Chicken Town. Discover delicious food, unforgettable flavours and the Chicken Town experience in Freetown, Sierra Leone. Open 24 hours.",
  keywords: [
    "Chicken Town",
    "Restaurant",
    "Freetown",
    "Sierra Leone",
    "Chicken",
    "Food",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
