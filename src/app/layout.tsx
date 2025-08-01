import type { Metadata } from "next";
import { Geist, Geist_Mono, Roboto, DM_Sans, Poppins } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900", "1000"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Aeres Studio - Filmagem Aérea Profissional",
  description: "Eleve sua visão com nossos serviços especializados de filmagem aérea. Capturamos momentos únicos com drones profissionais para eventos, empresas e imóveis.",
  keywords: "filmagem aérea, drone, videografia, eventos, casamentos, empresas, imóveis, João Pessoa, Paraíba",
  authors: [{ name: "Aeres Studio" }],
  creator: "Aeres Studio",
  publisher: "Aeres Studio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://aereslp.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Aeres Studio - Filmagem Aérea Profissional",
    description: "Eleve sua visão com nossos serviços especializados de filmagem aérea. Capturamos momentos únicos com drones profissionais.",
    url: 'https://aereslp.com',
    siteName: 'Aeres Studio',
    images: [
      {
        url: '/heroImage.png',
        width: 1200,
        height: 630,
        alt: 'Aeres Studio - Filmagem Aérea',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Aeres Studio - Filmagem Aérea Profissional",
    description: "Eleve sua visão com nossos serviços especializados de filmagem aérea.",
    images: ['/heroImage.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${roboto.variable} ${dmSans.variable} ${poppins.variable} antialiased bg-slate-900 text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
