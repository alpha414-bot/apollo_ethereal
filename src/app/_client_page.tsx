"use client";
import classNames from "classnames";
import { Playpen_Sans, Roboto } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import HrefOnlyLink from "./_components/HrefOnly";
import Badge from "./_components/badge";
import Glow from "./_components/glow";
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
          <div className="min-h-screen max-h-auto relative flex flex-col items-center justify-center bg-gray-950/45 pt-36 pb-12 md:items-start md:pt-48">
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
        <main className="space-y-7 py-16 md:px-12">
          <Badge title="Ethereal: The Future is here!" />
          <section className="grid grid-cols-1 gap-x-8 gap-y-5 p-3 md:grid-cols-2 md:p-6">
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
                      📊 We grant you fractional parts, dividends, and stocks in
                      Ethereal.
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
          <Badge title="Join the movement" />
          <section className="space-y-3 p-3">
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
        "group relative flex cursor-pointer flex-col overflow-hidden border-white shadow-none shadow-gray-800 hover:shadow-lg md:border-2",
        {
          "md:!rounded-t-xl md:!rounded-b-none": type == "top",
          "md:!rounded-t-none md:!rounded-b-xl": type == "bottom",
          "md:!rounded-xl": type == "full",
        },
      )}
      onClick={(e) => {
        setTimeout(() => {
          if (data?.whatsapp_link) {
            gtag_report_conversion();
            window.open(data.whatsapp_link, "_blank");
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
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-gray-950/75 opacity-0 transition duration-700 ease-in-out group-hover:opacity-100">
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
}: {
  title: string;
  description: ReactNode;
  image: string;
}) => {
  return (
    <section className="glass section">
      <h2 className="title">{title}</h2>
      <div className="section-grid">
        <div className={classNames(roboto.className, "section-title")}>
          {description}
        </div>
        <HrefOnlyLink target="_blank">
          <Glow>
            <Image
              src={image}
              alt="Ethereal Main Image"
              className="w-full rounded-lg"
              width={1024}
              height={1280}
            />
          </Glow>
        </HrefOnlyLink>
      </div>
    </section>
  );
};
