import app from "@/../package.json";
import { Metadata } from "next";
import ClientBlogPage from "./_client_page";

export const metadata: Metadata = {
  title: "Blog - Discover Ethereal Insights",
  description:
    "Explore the Ethereal blog for the latest updates, expert insights, and innovative solutions in the world of digital experiences and technology.",
  keywords: [
    "Ethereal App",
    "Download Ethereal",
    "Play Store",
    "Apple Store",
    "Digital Innovation",
    "Technology Insights",
    "Product Updates",
    "User Engagement",
    "Content Creation",
    "Tech Trends",
    "Explore Features",
    "Community",
    "Blog",
  ],
  alternates: {
    canonical: "/blog",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    images: "/opengraph-image/blog",
    type: "website",
    url: `${app.BASE_URL}/blog`,
    countryName: "Nigeria",
  },
};

export default function Page() {
  return <ClientBlogPage />;
}
