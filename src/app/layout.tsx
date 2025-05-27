import app from "@/../package.json";
import { QueryClientProvider } from "@tanstack/react-query";
import { Analytics } from "@vercel/analytics/next";
import classNames from "classnames";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import Footer from "./_components/footer";
import HrefOnlyLink from "./_components/HrefOnly";
import { Client } from "./_modules/client";
import "./globals.css";

const poppins = Poppins({
  preload: true,
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(app.BASE_URL),
  title:
    "Ethereal - Next-Gen Digital Platform for Earning, Learning & Ownership",
  description:
    "Discover Ethereal: the leading platform to earn online, master new skills, and own a stake in the future. Join a vibrant community for play-to-earn gaming, creative content, and exclusive courses. Start your journey to financial freedom and personal growth with Ethereal today.",
  generator: "Next.js",
  keywords: [
    "Ethereal",
    "earn online",
    "learn new skills",
    "digital ownership",
    "play to earn",
    "online courses",
    "financial freedom",
    "community platform",
    "creative content",
    "fractional shares",
    ...(app.keywords || []),
  ],
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "Ox4LQnS9sbzSHlkckr2u_wlBdsmtmEs1b-36c0ezi_M",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: "Ethereal",
    images: "/opengraph-image/home",
    type: "website",
    url: `${app.BASE_URL}/`,
    countryName: "Nigeria",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const links = [
    {
      href: "/",
      name: "home",
    },
    {
      href: "/about",
      name: "About",
    },
    {
      href: "/blog",
      name: "Blog",
    },
    {
      href: "/downloads",
      name: "Download",
    },
  ];
  return (
    <QueryClientProvider client={Client}>
      <Analytics />
      <html lang="en">
        <head>
          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
            integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
          />
          <script
            async
            src="https://www.googletagmanager.com/gtag/js?id=AW-17116377888"
          ></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `
              window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());  gtag('config', 'AW-17116377888');
              `,
            }}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
              <!-- Event snippet for Sign-up conversion page In your html page, add the snippet and call gtag_report_conversion when someone clicks on the chosen link or button. -->
              function gtag_report_conversion(url)  { var callback = function () { if (typeof(url) != 'undefined') { window.location = url; } }; gtag('event', 'conversion', { 'send_to': 'AW-17116377888/j_jcCNDXis4aEKDm3OE_', 'value': 1.0, 'currency': 'USD', 'event_callback': callback }); return false; }
            `,
            }}
          />
        </head>
        <body className={`${poppins.className} relative antialiased`}>
          <nav className="absolute top-0 right-0 left-0 z-40 flex items-center justify-between bg-transparent px-4 py-4 md:px-12 md:py-5">
            <div className="flex items-center gap-12">
              <Link href="/">
                <Image
                  src={"/img/logo/logo_t.png"}
                  alt="ethereal logo image"
                  width={422}
                  height={139}
                  className="block w-24 md:w-32"
                />
              </Link>
              <ul className="hidden gap-x-4 md:flex">
                {links.map((item, i) => (
                  <li key={i}>
                    <Link href={item?.href} rel="follow" className="nav-link">
                      {item?.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link href={"/register"} className="btn">
              Register
            </Link>
          </nav>
          {children}
          <Footer />
          <nav className="fixed right-0 bottom-4 left-0 z-40 mx-2 mb-0.5 block overflow-hidden rounded-xl md:hidden">
            <ul className="glass relative z-40 grid grid-cols-4 items-center justify-center gap-4 !rounded-none !px-2 py-2 text-white">
              <NavLabel to="/" title="Home" iconClass="fa-house" />
              <NavLabel to="/about" title="About" iconClass="fa-circle-info" />
              <NavLabel to="/blog" title="Blog" iconClass="fa-rss" />
              <NavLabel
                to="/downloads"
                title="Download"
                iconClass="fa-download"
              />
            </ul>
            <div className="to-main-500/65 absolute top-0 right-2 bottom-0 left-2 z-0 bg-gradient-to-r from-transparent from-20% md:from-transparent md:to-transparent"></div>
          </nav>

          <HrefOnlyLink
            target="_blank"
            className="bg-main-700 fixed right-5 bottom-28 z-50 p-0.5 shadow-md shadow-white md:bottom-3"
          >
            <Image
              src="/img/ethereal_welcome.png"
              alt="Welcome to Ethereal"
              width={512}
              className="h-20 w-20 md:h-24 md:w-24"
              height={512}
            />
          </HrefOnlyLink>
        </body>
      </html>
    </QueryClientProvider>
  );
}
const NavLabel = ({
  to,
  title,
  iconClass,
}: {
  to: string;
  title: string;
  iconClass: string;
}) => {
  return (
    <Link
      href={to}
      className={classNames(
        "flex flex-col items-center justify-center gap-1 py-1",
      )}
    >
      <i
        className={classNames(
          "fa-solid !block text-2xl leading-none",
          iconClass,
        )}
      ></i>
      <span className="font-lato text-sm font-bold text-white uppercase decoration-dotted underline-offset-4 md:text-base">
        {title}
      </span>
    </Link>
  );
};
