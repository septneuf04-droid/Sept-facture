import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/Toaster";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16A34A",
};

export const metadata: Metadata = {
  title: "Sept-facture | Facturation intelligente bidevise (CDF / USD) en RDC",
  description: "Plateforme SaaS de facturation multidevises, gestion des identifiants fiscaux (NIF, RCCM), calcul automatique de TVA 16% et suivi des paiements Mobile Money (M-Pesa, Airtel, Orange) pour entrepreneurs en RDC.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sept-facture.cd"),
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sept-facture RDC — Logiciel de Facturation Bidevise CDF & USD",
    description: "Émettez des factures professionnelles en Franc Congolais et Dollar US, calculez automatiquement la TVA légale et suivez vos encaissements.",
    url: "https://sept-facture.cd",
    siteName: "Sept-facture RDC",
    locale: "fr_CD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sept-facture RDC — Facturation intelligente",
    description: "Facturation bidevise (CDF & USD), TVA automatique et Mobile Money pour les entreprises de RDC.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme="business">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Encode+Sans+Semi+Expanded:wght@100;200;300;400;500;600;700;800;900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-base-200 text-base-content selection:bg-emerald-100 selection:text-emerald-950">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
