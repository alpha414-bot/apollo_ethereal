import app from "@/../package.json";
import { Metadata } from "next";
import ClientAboutPage from "./_client_page";

export const metadata: Metadata = {
  title: "Ethereal - Elevate Your Social Media Experience",
  description:
    "Discover Ethereal, the ultimate platform to enhance your social media presence, connect with a vibrant community, share engaging content, and unlock new opportunities for growth and collaboration.",
  keywords: [
    "Ethereal",
    "Social Media Platform",
    "Community Engagement",
    "Content Sharing",
    "Grow Audience",
    "Connect Online",
    "Digital Networking",
    "Social Collaboration",
    "Influencer Tools",
    "Online Community",
  ],
  alternates: {
    canonical: "/about",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: "Ethereal",
    images: "/opengraph-image/about",
    type: "website",
    url: `${app.BASE_URL}/about`,
    countryName: "Nigeria",
  },
};

export default function Page() {
  return <ClientAboutPage />;
}
