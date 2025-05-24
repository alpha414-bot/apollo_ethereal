import app from "@/../package.json";
import { Metadata } from "next";
import ClientRegisterPage from "./_client_page";

export const metadata: Metadata = {
  title: "Sign Up - Ethereal | Effortless Social Media Earnings & Rewards",
  description:
    "Join Ethereal and unlock new ways to earn from your social media activity. Sign up now to access exclusive rewards, instant payouts, and premium features. Grow your influence, monetize your engagement, and enjoy a secure, user-friendly experience tailored for creators and users in Nigeria.",
  keywords: [
    "Sign Up Ethereal",
    "Ethereal Registration",
    "Social Media Earnings",
    "Monetize Social Media Nigeria",
    "Earn Online Nigeria",
    "Instant Payouts",
    "Influencer Rewards",
    "Content Monetization",
    "Premium Social Platform",
    "Secure Social Media",
    "Nigeria Social App",
    "Ethereal App Download",
    "Best Social Media Nigeria",
  ],
  alternates: {
    canonical: "/register",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: "Ethereal",
    images: "/opengraph-image/register",
    type: "website",
    url: `${app.BASE_URL}/register`,
    countryName: "Nigeria",
  },
};
export default function Page() {
  return <ClientRegisterPage />;
}
