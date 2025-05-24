import app from "@/../package.json";
import { Metadata } from "next";
import ClientDownloadPage from "./_client_page";

export const metadata: Metadata = {
  title: "Download Ethereal App - Productivity & Collaboration Tools for Teams",
  description:
    "Get the Ethereal App for seamless team collaboration, productivity, and project management. Download now for Android and iOS to streamline workflows, communicate efficiently, and boost your team's performance. Trusted by professionals for secure and intuitive teamwork.",
  keywords: [
    "Ethereal App",
    "Team Collaboration",
    "Productivity Tools",
    "Project Management",
    "Download App",
    "Android App",
    "iOS App",
    "Workplace Communication",
    "Task Management",
    "Teamwork",
    "Collaboration Software",
    "Business Productivity",
    "Remote Work Tools",
    "Workflow Management",
  ],
  alternates: {
    canonical: "/downloads",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: "Ethereal",
    images: "/opengraph-image/downloads",
    type: "website",
    url: `${app.BASE_URL}/downloads`,
    countryName: "Nigeria",
  },
};

export default function Page() {
  return <ClientDownloadPage />;
}
