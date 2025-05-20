import app from "@/../package.json";
import { Metadata } from "next";
import ClientDownloadPage from "./_client_page";

export const metadata: Metadata = {
  title: "Download App - Ethereal on Play Store & Apple Store",
  description:
    "Download the Ethereal App now on Play Store and Apple Store! Experience seamless digital asset management, secure transactions, and innovative blockchain features. Stay connected, manage your assets, and explore the future of decentralized technology with Ethereal.",
  keywords: [
    "Ethereal App",
    "Download App",
    "Play Store",
    "Apple Store",
    "Digital Asset Management",
    "Blockchain",
    "Secure Transactions",
    "Decentralized Technology",
    "Crypto Wallet",
    "Asset Management",
    "Blockchain Features",
    "Manage Assets",
    "Explore Blockchain",
  ],
  alternates: {
    canonical: "/downloads",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    images: "/opengraph-image/downloads",
    type: "website",
    url: `${app.BASE_URL}/downloads`,
    countryName: "Nigeria",
  },
};

export default function Page() {
  return <ClientDownloadPage />;
}
