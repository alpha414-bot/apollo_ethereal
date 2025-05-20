import app from "@/../package.json";
import { Metadata } from "next";
import ClientRegisterPage from "./_client_page";

export const metadata: Metadata = {
  title: "Register - Ethereal: Monetize Social Media Effortlessly",
  description:
    "Register on Ethereal today! Experience seamless social media monetization—earn rewards by engaging with posts, reading blogs, completing tasks, playing games, and purchasing data & airtime. Enjoy weekly payouts, exclusive bonuses, and a smooth user experience!",
  keywords: [
    "Register Ethereal",
    "Social Media Monetization",
    "Earn Rewards Online",
    "Weekly Payouts",
    "Exclusive Bonuses",
    "Buy Data",
    "Buy Airtime",
    "Engage with Content",
    "Complete Tasks Online",
    "Play Games for Rewards",
    "Download Ethereal App",
    "Google Play Store",
    "Apple App Store",
  ],
  alternates: {
    canonical: "/register",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    images: "/opengraph-image/register",
    type: "website",
    url: `${app.BASE_URL}/register`,
    countryName: "Nigeria",
  },
};
export default function Page() {
  return <ClientRegisterPage />;
}
