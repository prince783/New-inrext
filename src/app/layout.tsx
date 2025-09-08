import "./globals.css";
import React from "react";
import { ThemeProvider } from "./content/ThemeContext";
import { AuthProvider } from "./content/AuthContext";
import Navbar from "./components/Header/Navbar";
import Footer from "./components/footer/Footer";
import WhatsAppButton from "./whatsappbutton/page";

export const metadata = {
  title: "Inrext",
  description: "Real Estate Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Head is now empty; fonts and favicon are in _document.js */}
      </head>
      <body className="antialiased bg-blue-50 min-h-screen">
        <AuthProvider>
          <ThemeProvider>
            {/* Navbar and Footer must be client components */}
            <Navbar />
            {children}
            <Footer />
            <WhatsAppButton />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}