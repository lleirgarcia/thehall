import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Hall - Un lugar para ofrendas de ego",
  description:
    "Un lugar enigmático para los que están dispuestos a ofrecer algo al vacío por unos segundos más de atención.",
  keywords: ["hall", "ofrenda", "ego", "enigmático", "comunidad"],
  openGraph: {
    title: "The Hall",
    description: "Un lugar para ofrendas de ego",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        <div className="vignette" aria-hidden="true" />
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
