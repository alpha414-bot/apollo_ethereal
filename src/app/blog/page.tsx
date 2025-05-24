import app from "@/../package.json";
import { Metadata } from "next";
import ClientBlogPage from "./_client_page";

export const metadata: Metadata = {
  title: "Ethereal Blog - Digital Innovation, Tech Trends & Creative Insights",
  description:
    "Stay ahead with Ethereal Blog: expert articles on digital innovation, technology trends, creative solutions, and user experience. Discover actionable insights for businesses and creators.",
  keywords: [
    "Ethereal Blog",
    "Digital Innovation",
    "Technology Trends",
    "Creative Solutions",
    "User Experience",
    "Business Insights",
    "Tech News",
    "Productivity",
    "Content Strategy",
    "Digital Transformation",
    "Creative Inspiration",
    "Web Development",
    "Design Thinking",
    "SEO Optimization",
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
    siteName: "Ethereal",
    images: "/opengraph-image/blog",
    type: "website",
    url: `${app.BASE_URL}/blog`,
    countryName: "Nigeria",
  },
};

export default function Page() {
  return <ClientBlogPage />;
}
