import type { Metadata } from "next";
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import LenisProvider from "@/components/layout/LenisProvider";
import './globals.css';

export const metadata: Metadata = {
  title: "Cake - Catatan Keuangan",
  description: "Personal finance tracker with premium spatial UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="health">
      <body>
        <div className="ambient-background"></div>
        
        <LenisProvider>
          <AuthProvider>
            <ThemeProvider>
              {children}
            </ThemeProvider>
          </AuthProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
