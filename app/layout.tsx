import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Freelance Dev — Веб-разработка, Автоматизация, ИИ-агенты",
  description:
    "Разрабатываю веб-приложения, автоматизирую бизнес-процессы и строю ИИ-агентов, которые экономят время и деньги.",
  openGraph: {
    title: "Freelance Dev — Веб, Автоматизация, ИИ",
    description: "Системы, которые работают за вас",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
