"use client";
import classNames from "classnames";
import { Playpen_Sans, Roboto } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import HrefOnlyLink from "./_components/HrefOnly";
import Badge from "./_components/badge";
import GlassCard from "./_components/glasscard";
import Glow from "./_components/glow";
import Slick from "./_components/slider";
import { useAgentInfo } from "./_modules/client";

const playpen = Playpen_Sans({
  preload: true,
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});
const roboto = Roboto({
  preload: true,
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});
const GlassCardData = [
  {
    image: "/img/ethereal_b.jpg",
    title: "Ethereal Skill Pool / Knowledge Vault",
    description: (
      <ul className="text-sm">
        <li>
          📊 We grant you fractional parts, dividends, and stocks in Ethereal.
        </li>
        <li>💹 As we grow, your shares grow in value.</li>
        <li>💸 Sell your shares anytime, at your convenience.</li>
        <li>👉 Become a part of something bigger—Join us now!</li>
      </ul>
    ),
  },
  {
    image: "/img/ethereal_k.jpg",
    title: "The Future Is Closer Than Imagined",
    description: (
      <>
        <p className="text-sm font-medium">
          Ethereal bridges today's hustle with tomorrow's innovation.
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            "Tap into Web3-powered earning tools",
            "Own fractional shares of the future",
            "Collaborate with global creators",
            "Grow with a platform built for visionaries",
          ].map((item, i) => (
            <Glow blur={false} key={i}>
              <div
                key={i}
                className="w-full rounded-lg border bg-black px-4 py-3 text-center text-xs"
              >
                <strong className="!text-xs">{item}</strong>
              </div>
            </Glow>
          ))}
        </div>
      </>
    ),
  },
  {
    image: "/img/ethereal_game.jpg",
    title: "Play & Earn Real Cash from Games You Love",
    description: (
      <>
        <p className="text-sm font-medium">
          What if fun could pay the bills? <br />
          With Ethereal, your favorite games now come with real-world rewards.
        </p>
        <ul className="mt-3 space-y-2">
          <li>🕹️ Play daily.</li>
          <li>💰 Earn up to $20 every day.</li>
          <li>🎯 No gimmicks. Just gameplay and payouts.</li>
        </ul>
      </>
    ),
  },
  {
    image: "/img/ethereal_d.jpg",
    title: "Ethereal's World of Artistry",
    description: (
      <>
        <p className="text-sm font-medium">
          Unleash Your Creative Power and master skills in
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            "Copywriting",
            "Graphic Design",
            "Development",
            "Content Creation",
            "E-commerce",
            "UI/UX",
            "Language Proficiency",
            "NFT Creations",
          ].map((item, i) => (
            <Glow blur={false} key={i}>
              <div
                key={i}
                className="w-full rounded-lg border bg-black px-4 py-3 text-center text-xs"
              >
                <strong className="!text-xs">{item}</strong>
              </div>
            </Glow>
          ))}
        </div>
      </>
    ),
  },
  {
    image: "/img/ethereal_tiktok.jpg",
    title: "Get Paid From TikTok with Ethereal",
    description: (
      <>
        <p className="font-medium">
          Whether you're a dancer, comic, skit-maker, or trendsetter—Ethereal
          turns your creativity into currency.
        </p>
        {[
          "Join our Ethereal Creator Program",
          "Post content, complete streaks, and grow followers",
          "Get paid directly for the attention you earn",
          "Collaborate with brands and boost your reach",
        ].map((item, i) => (
          <Glow blur={false} key={i}>
            <div
              key={i}
              className="w-full rounded-lg border bg-black px-4 py-3 text-center text-xs"
            >
              <strong className="!text-xs">{item}</strong>
            </div>
          </Glow>
        ))}
      </>
    ),
  },
];
export default function ClientHomePage() {
  return (
    <main className="">
      <section className="relative inset-0 w-full space-y-4">
        {/* Video Overlaay */}
        <div className="relative">
          <div className="absolute inset-0">
            <video
              id="overlay-video-1"
              className="video"
              src="/video/overlay_a.mp4"
              autoPlay
              muted
              playsInline
              loop={false}
              onContextMenu={() => {}}
              onEnded={(e) => {
                const video1 = document.getElementById(
                  "overlay-video-1",
                ) as HTMLVideoElement | null;
                const video2 = document.getElementById(
                  "overlay-video-2",
                ) as HTMLVideoElement | null;
                if (video2) video2.play();
                if (video1) {
                  video1.style.display = "none";
                }
              }}
            />
            <video
              id="overlay-video-2"
              className="video"
              src="/video/overlay_b.mp4"
              autoPlay={false}
              muted
              playsInline
              onContextMenu={() => {}}
              loop
              style={{ display: "none" }}
              onPlay={(e) => (e.currentTarget.style.display = "block")}
              onEnded={(e) => {
                e.currentTarget.currentTime = 0;
                e.currentTarget.play();
              }}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
              (function() {
                var v1 = document.querySelector('video[src="/video/overlay_a.mp4"]');
                var v2 = document.getElementById('overlay-video-2');
                if (v2) {
                  v2.style.display = "none";
                  v2.onplay = function() { v2.style.display = "block"; };
                  v2.onended = function() { v2.currentTime = 0; v2.play(); };
                }
                if (v1 && v2) {
                  v1.onended = function() { v2.play(); };
                }
              })();
            `,
              }}
            />
          </div>
          <div className="max-h-auto relative flex min-h-screen flex-col items-center justify-center bg-gray-950/45 pt-36 pb-12 md:items-start md:pt-48">
            <div className="w-full max-w-2xl space-y-5 px-4 text-center md:space-y-8 md:px-12 md:text-left">
              <div
                className={classNames(
                  playpen.className,
                  "space-y-2 text-3xl font-black md:space-y-3 md:text-5xl",
                )}
              >
                <h1 className="">PRESENT IS PAST.</h1>
                <h1 className="">THE FUTURE IS NOW!</h1>
              </div>
              <p>
                <strong className="text-base font-normal">
                  Ethereal is an all-in-one digital platform that allows users
                  to earn money, gain skills, and own shares in the company
                  simply by participating. It combines play-to-earn gaming,
                  skill-building through creative content and courses, and a
                  unique ownership model where users can earn fractional company
                  shares.
                </strong>
              </p>
              <div className="flex w-full items-center justify-between">
                {[
                  { title: "Name", value: "Ethereal" },
                  { title: "Country", value: "Nigeria" },
                  { title: "Currency", value: "USD" },
                ].map((item, i) => (
                  <div className="" key={i}>
                    <p className="text-sm text-white/75">{item.title}</p>
                    <p className="text-lg font-bold">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center gap-x-4 gap-y-5 md:flex-row md:items-stretch">
                <Link href={"/register"} className="btn !px-8 md:!text-lg">
                  Join Us
                </Link>
                <div className="flex items-center gap-x-4 gap-y-3">
                  <HrefOnlyLink target="_blank">
                    <img
                      src="/img/google_play.png"
                      alt="Download ethereal app on google play store"
                      className="w-32 rounded-lg border border-white"
                      loading="lazy"
                      decoding="async"
                    />
                  </HrefOnlyLink>
                  <HrefOnlyLink target="_blank">
                    <img
                      src="/img/apple_store.png"
                      alt="Download ethereal app on apple store"
                      className="w-32 rounded-lg border border-white"
                      loading="lazy"
                      decoding="async"
                    />
                  </HrefOnlyLink>
                </div>
              </div>
            </div>
          </div>
        </div>
        <main className="main space-y-16">
          <section className="space-y-6">
            <Badge title="Ethereal: The Future is here!" />
            <section className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
              <HomeCard
                title="Be part of the process"
                description={
                  <div>
                    <p>Receive Bits & Shares of Ethereal</p>
                    <p>
                      As a user, you're more than just a member—you're a
                      shareholder.
                    </p>
                    <ul>
                      <li>
                        📊 We grant you fractional parts, dividends, and stocks
                        in Ethereal.
                      </li>
                      <li>💹 As we grow, your shares grow in value.</li>
                      <li>💸 Sell your shares anytime, at your convenience.</li>
                      <li>👉 Become a part of something bigger—Join us now!</li>
                    </ul>
                  </div>
                }
                image="/img/ethereal_c.jpg"
              />
              <HomeCard
                title="Monetize Snapchat With Us"
                description={
                  <div>
                    <p>
                      Earn up to $50 by joining our 25-Day Ethereal Streak
                      Challenge!
                    </p>
                    <ul>
                      <li>📽️ Post daily Ethereal content on Snapchat</li>
                      <li>🎁 Get rewarded with up to $50</li>
                      <li>✅ Consistency pays off!</li>
                      <li>👉 Follow the steps and join us now!</li>
                    </ul>
                  </div>
                }
                image="/img/ethereal_f.jpg"
              />
            </section>
          </section>
          <section className="space-y-6">
            <Badge title="Join the movement" />
            <section className="space-y-3">
              <h2 className="text-3xl font-bold underline decoration-dotted underline-offset-4">
                Ethereal Game Feature
              </h2>
              <HomeCard
                title=""
                description={
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-2xl font-semibold">
                        Play & Earn Real Cash
                      </h2>
                      <div className="text-lg">
                        <p>Turn your favorite games into daily rewards!</p>
                        <p>
                          💰 Earn up to $20 per day just by playing games like:
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-0 sm:grid-cols-3 sm:gap-2">
                      <div className="grid grid-rows-2 gap-0">
                        <HomeGameCard
                          title="Subway Surfers"
                          img="https://i.pinimg.com/736x/98/00/28/9800281c8b277f60cda1d360d1f55e7e.jpg"
                        />
                        <HomeGameCard
                          title="Chess"
                          type="bottom"
                          img="https://i.pinimg.com/736x/58/e2/35/58e235d40d694f57a432595baa7f6bfe.jpg"
                        />
                      </div>
                      <HomeGameCard
                        title="Temple Run"
                        type="full"
                        img="https://i.pinimg.com/736x/37/0e/c5/370ec571b560e9a418338c9c02972c37.jpg"
                      />
                      <div className="col-span-2 grid grid-cols-2 gap-0 sm:col-span-1 sm:grid-cols-1 sm:grid-rows-2">
                        <HomeGameCard
                          title="Ludo"
                          img="https://i.pinimg.com/736x/5a/8f/70/5a8f70917c84776c11847d17387915b9.jpg"
                        />
                        <HomeGameCard
                          title="Candy Crush"
                          type="bottom"
                          img="https://i.pinimg.com/736x/c5/57/18/c55718427eb9588a07fb4a809cb916c6.jpg"
                        />
                      </div>
                    </div>
                  </div>
                }
                image="/img/ethereal_game.jpg"
              />
            </section>
          </section>
          <section className="space-y-6">
            <Badge title="Ethereal: Knowledge Vault & Skill Pool" />
            <div className="relative">
              <Slick
                {...{
                  infinite: true,
                  dots: true,
                  pauseOnHover: true,
                  autoplay: true,
                  autoplaySpeed: 4500,
                  customPaging: () => <div></div>,
                  dotsClass: "py-2",
                  appendDots: (dots: React.ReactNode[]) => (
                    <div>
                      <ul className="custom-slick-dot">{dots}</ul>
                    </div>
                  ),
                }}
              >
                {GlassCardData.map((item, i) => (
                  <GlassCard
                    key={i}
                    description={item.description}
                    image={item.image}
                    title={item.title}
                  />
                ))}
              </Slick>
            </div>
            <section className="flex flex-col items-center justify-center gap-x-4 gap-y-4 md:flex-row">
              <Link href="/register" className="btn w-full md:w-auto">
                <i className="fa-solid fa-user-plus"></i>
                <span>Register</span>
              </Link>
              <Link
                href="/downloads"
                className="btn w-full !bg-gray-200 md:w-auto"
              >
                <i className="fa-solid fa-download"></i>
                <span>Download app</span>
              </Link>
            </section>
            <section className="glass py-12 space-y-8">
              <h2 className="text-main-500 text-center text-2xl font-black underline decoration-dotted underline-offset-4 md:text-3xl">
                Download Mobile App
              </h2>
              <div className="flex flex-col items-center justify-center gap-x-2 gap-y-5 md:flex-row md:gap-10">
                <HrefOnlyLink target="_blank">
                  <Image
                    src="/img/google_play.png"
                    alt="Download delux on play store"
                    className="w-full rounded-lg border border-white md:w-56"
                    width={400}
                    height={400}
                  />
                </HrefOnlyLink>
                <HrefOnlyLink target="_blank">
                  <Image
                    src="/img/apple_store.png"
                    alt="Download delux app on apple store"
                    className="w-full rounded-lg border border-white md:w-56"
                    width={400}
                    height={400}
                  />
                </HrefOnlyLink>
              </div>
            </section>
            <div className="hidden">
              <HomeCard
                title="Ethereal Skill Pool / Knowledge Vault"
                blur={false}
                description={
                  <>
                    Tap into unlimited ideas and creativity on Etherea. ✨
                    Upload your ideas, skits, and branded courses. 🌍 Access
                    content from top creators and innovators. 📈 Monetize your
                    knowledge and creativity. 🎓 Your knowledge can earn you a
                    thousand more!
                  </>
                }
                image="/img/logo/logo_t.png"
              />
            </div>
          </section>
        </main>
      </section>
    </main>
  );
}
interface HomeGameCardInterface {
  title: string;
  img: string;
  type?: "top" | "bottom" | "full";
}
const HomeGameCard = ({ title, img, type = "top" }: HomeGameCardInterface) => {
  const { data } = useAgentInfo();
  return (
    <div
      className={classNames(
        "group border-main-100 relative flex cursor-pointer flex-col overflow-hidden shadow-none shadow-gray-800 hover:shadow-lg md:border-2",
        {
          "md:!rounded-t-xl md:!rounded-b-none": type == "top",
          "md:!rounded-t-none md:!rounded-b-xl": type == "bottom",
          "md:!rounded-xl": type == "full",
        },
      )}
      onClick={(e) => {
        setTimeout(() => {
          if (data?.whatsapp_link) {
            window.open(data.whatsapp_link, "");
            gtag_report_conversion();
          }
        }, 1500);
      }}
    >
      <img
        src={img}
        className={classNames(
          "h-full w-full rounded-t-xl object-cover shadow-md shadow-gray-800",
          {
            "max-h-48": type != "full",
            "!rounded-none": type == "bottom",
          },
        )}
      />
      <div className="bg-main-950/75 absolute inset-0 flex flex-col items-center justify-center gap-1.5 opacity-0 transition duration-700 ease-in-out group-hover:opacity-100">
        <i className="fa-solid fa-gamepad fa-2x tex`t-gray-300"></i>
        <span className="text-sm">
          Play{" "}
          <span className="underline decoration-dotted underline-offset-4">
            {title}!
          </span>
        </span>
      </div>
    </div>
  );
};
const HomeCard = ({
  title,
  description,
  image,
  blur = true,
}: {
  title: string;
  description: ReactNode;
  image: string;
  blur?: boolean;
}) => {
  return (
    <section className="glass section">
      <h2 className="title">{title}</h2>
      <div className="section-grid">
        <div className={classNames(roboto.className, "section-title")}>
          {description}
        </div>
        <HrefOnlyLink target="_blank">
          <Glow blur={blur}>
            <Image
              src={image}
              alt="Ethereal Main Image"
              className="bg-background mx-auto w-full rounded-lg"
              width={1024}
              height={1280}
            />
          </Glow>
        </HrefOnlyLink>
      </div>
    </section>
  );
};
