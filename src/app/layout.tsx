import type { Metadata } from "next";
import { Poppins, Inter, Montserrat } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PHARMAVET | Clínica Veterinaria en San Borja, Lima",
  description:
    "Atención veterinaria integral, grooming especializado y medicina preventiva para perros y gatos en San Borja, Lima. Más de 5,000 mascotas atendidas con amor y profesionalismo.",
  keywords:
    "veterinaria San Borja, clínica veterinaria Lima, grooming mascotas, vacunas perros, vacunas gatos, Pharmavet",
  openGraph: {
    title: "PHARMAVET | Porque su salud también es nuestra prioridad",
    description:
      "Clínica veterinaria premium en San Borja, Lima. Consultas, vacunas, grooming, cirugías y más.",
    type: "website",
    locale: "es_PE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${inter.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
