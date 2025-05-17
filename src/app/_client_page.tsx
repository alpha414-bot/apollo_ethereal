"use client";
import Image from "next/image";
import Glow from "./_components/glow";
import { Playpen_Sans } from "next/font/google";
import classNames from "classnames";
import Link from "next/link";
import { title } from "process";
import HrefOnlyLink from "./_components/HrefOnly";

const playpen = Playpen_Sans({
  preload: true,
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export default function ClientHomePage() {
  return (
    <main className="">
      <section className="absolute top-0 right-0 left-0">
        {/* Video Overlaay */}
        <div className="relative">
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
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-950/35 pt-20 pb-12 md:items-start md:pt-32">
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
              <div className="flex flex-col items-center gap-x-4 gap-y-3 md:flex-row md:items-stretch">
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
        <section className="p-6">
          <Glow>
            <Image
              src="/img/ethereal_intro.jpeg"
              alt="Ethereal Main Image"
              className="w-46"
              width={1024}
              height={1280}
            />
          </Glow>
        </section>
      </section>
    </main>
  );
}
