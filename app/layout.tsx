
import type { Metadata } from "next";
import "./globals.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Sidebar from "./components/Sidebar";

import ShopContextProvider from "./context/ShopContext";
import { ClientProvider } from "@/app/provider/clientProvider";

export const metadata: Metadata = {
  title: "LUMINE",
  description: "Discover fashion and explore the latest collections at LUMINE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ShopContextProvider>
        <body className="min-h-screen w-full flex flex-col">
          <ClientProvider>
            <Navbar />
            <Cart />
            <Sidebar />

            {children}

            <Footer />
          </ClientProvider>
        </body>
      </ShopContextProvider>
    </html>
  );
}
