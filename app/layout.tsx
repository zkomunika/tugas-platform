import Link from "next/link";
import "./globals.css";
import { CartProvider } from "./context/CartContext";
import CartIndicator from "./components/CartIndicator";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <CartProvider>
          <nav className="bg-white shadow-md">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
              <h1 className="text-xl font-bold text-blue-600">MiniStore</h1>
              <div className="space-x-6">
                <div className="text-gray-700 inline-flex items-center space-x-1">
                  Cart
                  <CartIndicator />
                </div>
                <Link href="/products" className="text-gray-700 hover:text-blue-600">
                  Products
                </Link>
                <Link href="/search" className="text-gray-700 hover:text-blue-600">
                  Search
                </Link>
              </div>
            </div>
          </nav>

          <main>{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
