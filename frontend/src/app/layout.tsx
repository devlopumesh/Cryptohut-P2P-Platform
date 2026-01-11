import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crypto Hut | Trade, Earn & Grow",
  description: "A secure and powerful platform to trade USDT, manage INRT liquidity, track portfolio, and perform real-time crypto transactions with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
        />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <style>{`
          * {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
          }
        `}</style>
      </head>
      <body className="bg-white text-gray-800">
        {children}
      </body>
    </html>
  );
}