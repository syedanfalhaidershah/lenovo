import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CarePlus Hospital",
  description: "Your Trusted Healthcare Partner",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="p-6 bg-gradient-to-r from-green-800 to-green-600 text-white flex justify-between items-center shadow-lg">
          <h1 className="text-2xl font-bold">🏥 CarePlus Hospital</h1>
          <nav className="space-x-6 font-medium">
            <a href="/" className="hover:text-yellow-200">Home</a>
            <a href="/about" className="hover:text-yellow-200">About</a>
            <a href="/contact" className="hover:text-yellow-200">Contact</a>
          </nav>
        </header>

        {/* Main */}
        <main className="p-8">{children}</main>

        {/* Footer */}
        <footer className="p-4 bg-green-800 text-center text-white mt-8">
          © 2025 CarePlus Hospital | Caring for Your Health
        </footer>
      </body>
    </html>
  );
}
