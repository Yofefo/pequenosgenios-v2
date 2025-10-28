import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Pequenos Gênios - Desenvolva o Potencial do Seu Filho",
  description: "Método comprovado para desenvolver habilidades cognitivas e emocionais das crianças. Transforme seu filho em um pequeno gênio!",
  keywords: "desenvolvimento infantil, educação, crianças, habilidades cognitivas, pequenos gênios",
  openGraph: {
    title: "Pequenos Gênios - Desenvolva o Potencial do Seu Filho",
    description: "Método comprovado para desenvolver habilidades cognitivas e emocionais das crianças.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
