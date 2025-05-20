import app from "@/../package.json";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ETHEREAL - 404 Not Found ",
  description: "Page Not Found",
  generator: "Next.js",
  alternates: {
    canonical: "/not-found",
  },
  robots: {
    index: false,
    follow: false,
    nocache: false,
  },
  openGraph: {
    images: "/opengraph-image/not-found",
    type: "website",
    url: `${app.BASE_URL}/not-found`,
    countryName: "Nigeria",
  },
};

export default function Page() {
  return (
    <main className="">
      <div className="flex min-h-[80vh] flex-col items-center justify-center gap-4 divide-gray-300 md:flex-row md:divide-x-2">
        <div className="md:pr-4">
          <p className="text-3xl font-extrabold">404</p>
        </div>
        <p className="font-medium md:text-sm">This page could not be found.</p>
      </div>
    </main>
  );
}
