"use client";
import classNames from "classnames";
import { Oxanium } from "next/font/google";
import Image from "next/image";
import HrefOnlyLink from "../_components/HrefOnly";
import Slick from "../_components/slider";

const oxanium = Oxanium({
  preload: true,
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const GalleryImg = ({ img, title }: { img: string; title: string }) => (
  <HrefOnlyLink className="block p-2">
    <Image
      src={img}
      className="cursor-pointer rounded-2xl shadow-sm shadow-gray-950 transition duration-700 ease-out hover:shadow-lg"
      alt={`${title} gallery`}
      width={2046}
      height={2058}
    />
  </HrefOnlyLink>
);
export default function ClientAboutPage() {
  const gallery = [
    { img: "/img/ethereal_welcome.png", title: "Welcome to Ethereal" },
    { img: "/img/ethereal_i.jpg", title: "The Future is Now" },
    { img: "/img/ethereal_intro.jpg", title: "Ethereal Intro" },
    { img: "/img/ethereal_c.jpg", title: "Ethereal Share Bits" },
    {
      img: "/img/ethereal_a.jpg",
      title: "Bonus Gift",
    },
    {
      img: "/img/ethereal_b.jpg",
      title: "knowledge Vault",
    },
    { img: "/img/ethereal_d.jpg", title: "Ethereal Artistry" },
    { img: "/img/ethereal_j.jpg", title: "Ethereal From Both Direction" },
    { img: "/img/ethereal_e.jpg", title: "Paid on Every View" },
    { img: "/img/ethereal_g.jpg", title: "Paid on Reading Words" },
    { img: "/img/ethereal_f.jpg", title: "Social Boast on Ethereal" },
    { img: "/img/ethereal_social.jpg", title: "Elevate Social Presence" },
    { img: "/img/ethereal_tiktok.jpg", title: "Get paid from tiktok" },
    { img: "/img/ethereal_o.jpg", title: "Earn from tiktok revenue" },
    { img: "/img/ethereal_snapchat.jpg", title: "Snapchat streak pays" },
    { img: "/img/ethereal_game.jpg", title: "Pay Games on Ethereal" },
    { img: "/img/ethereal_standard.jpg", title: "Ethereal Standard Plan" },
    { img: "/img/ethereal_extra.jpg", title: "Ethereal Extra Plan" },
    { img: "/img/ethereal_cac.jpg", title: "Ethereal CAC" },
    { img: "/img/ethereal_k.jpg", title: "The future is closer" },
    { img: "/img/ethereal_p.jpg", title: "Ethereal is the solution" },
  ];
  return (
    <main className="main space-y-5">
      <h4 className={classNames(oxanium.className, "text-5xl font-bold")}>
        Gallery
      </h4>
      <div className="glass space-y-5 p-4">
        <Slick
          {...{
            autoplay: true,
            autoplaySpeed: 2000,
            infinite: true,
            dots: true,
            adaptiveHeight: false,
          }}
          className="flex-wrap items-center"
        >
          {gallery.map((item, i) => (
            <GalleryImg key={i} {...item} />
          ))}
        </Slick>
      </div>
    </main>
  );
}
