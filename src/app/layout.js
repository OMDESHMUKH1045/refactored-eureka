import { Quicksand } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

export const metadata = {
  title: "Sandhya Gruhudyog",
  description: "Fresh homemade snacks & sweets crafted with love, purity, and authentic Maharashtrian flavor.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${quicksand.variable} font-sans antialiased`}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
