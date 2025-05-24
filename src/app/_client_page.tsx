"use client";
import { fakerEN_NG as faker } from "@faker-js/faker";
import { useQuery } from "@tanstack/react-query";
import classNames from "classnames";
import _ from "lodash";
import { Cousine, Kablammo, Oxanium, Roboto } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ReactNode, useEffect, useRef, useState } from "react";
import HrefOnlyLink from "./_components/HrefOnly";
import Badge from "./_components/badge";
import GlassCard from "./_components/glasscard";
import Glow from "./_components/glow";
import Slick from "./_components/slider";
import { useAgentInfo, useBlogs } from "./_modules/client";
import { stripHtml } from "./_modules/utils";

const oxanium = Oxanium({
  preload: true,
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});
const cousine = Cousine({
  preload: true,
  weight: ["400", "700"],
  subsets: ["latin"],
});
const playpen = Kablammo({
  preload: true,
  weight: ["400"],
  // weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});
const roboto = Roboto({
  preload: true,
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export default function ClientHomePage() {
  const { data: blog } = useBlogs();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  return (
    <main className="relative inset-0 w-full space-y-4">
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
            loop={true}
            onContextMenu={() => {}}
          />
        </div>
        <div className="max-h-auto relative flex min-h-screen flex-col items-center justify-center bg-gray-950/80 pt-36 pb-12 md:items-start md:pt-48">
          <div className="w-full max-w-2xl space-y-5 px-4 text-center md:space-y-8 md:px-12 md:text-left">
            <div
              className={classNames(
                playpen.className,
                "from-main-300 via-main-200 to-main-800 space-y-2 bg-gradient-to-tr bg-clip-text text-3xl font-black text-transparent md:space-y-3 md:text-6xl",
              )}
            >
              <h1 className="uppercase">The future isn't coming.</h1>
              <h1 className="uppercase">It's already here</h1>
            </div>
            <p>
              <strong className="text-base font-normal">
                Ethereal gives you the tools, access, and opportunity to thrive
                in the new digital age: Unlock smarter ways to earn, Join
                future-forward creators, Grow with every click, share, and idea.
                Don't just watch the future—live it.
              </strong>
            </p>
            <div className="flex flex-col items-center gap-x-4 gap-y-5 md:flex-row md:items-stretch">
              <Link href={"/register"} className="btn !px-8 md:!text-lg">
                Register
              </Link>
              <div className="flex items-center gap-x-4 gap-y-3">
                <HrefOnlyLink target="_blank">
                  <Image
                    src="/img/google_play.png"
                    alt="Download ethereal app on google play store"
                    className="w-32 rounded-lg border border-white"
                    loading="lazy"
                    decoding="async"
                    width={413}
                    height={122}
                  />
                </HrefOnlyLink>
                <HrefOnlyLink target="_blank">
                  <Image
                    src="/img/apple_store.png"
                    alt="Download ethereal app on apple store"
                    className="w-32 rounded-lg border border-white"
                    loading="lazy"
                    decoding="async"
                    width={413}
                    height={122}
                  />
                </HrefOnlyLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="main space-y-16 !py-8">
        <Marquee />
        <section className="space-y-6">
          <Badge title="Ethereal: Rewards on Gaming" />
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-1">
            <div className="grid grid-cols-1 items-start gap-x-8 gap-y-5 md:grid-cols-2">
              <div className="glass space-y-6 !rounded-t-3xl !bg-emerald-950 p-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold">
                    Play & Earn Real Cash
                  </h2>
                  <div className="text-lg">
                    <p>Turn your favorite games into daily rewards!</p>
                    <p>💰 Earn up to $20 per day just by playing games like:</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-0 sm:grid-cols-3 sm:gap-2">
                  <div className="grid grid-rows-2 gap-0">
                    <HomeGameCard
                      title="Subway Surfers"
                      img="/img/game/subway_surfers.jpg"
                    />
                    <HomeGameCard
                      title="Chess"
                      type="bottom"
                      img="/img/game/chess.jpg"
                    />
                  </div>
                  <HomeGameCard
                    title="Temple Run"
                    type="full"
                    img="/img/game/temple_run.jpg"
                  />
                  <div className="col-span-2 grid grid-cols-2 gap-0 sm:col-span-1 sm:grid-cols-1 sm:grid-rows-2">
                    <HomeGameCard title="Ludo" img="/img/game/ludo.jpg" />
                    <HomeGameCard
                      title="Candy Crush"
                      type="bottom"
                      img="/img/game/candy_crush.jpg"
                    />
                  </div>
                </div>
              </div>
              {isClient && <HomeLeaderboard />}
            </div>
          </div>
          <HomeCard
            title="Game Smarter. Win Bigger."
            description={
              <div>
                <p>Cash out while doing what you love—gaming.</p>
                <p>
                  With Ethereal's Play & Earn system, your favorite games now
                  reward your time with real cash.
                </p>
                <ul>
                  <li>🎯 No levels. No limits. Just results.</li>
                  <li>💵 Daily earnings up to $20</li>
                  <li>📱 Mobile and browser-friendly games</li>
                  <li>🔒 Safe, secure, and fun</li>
                  <li>🎮 Turn your skill into income.</li>
                  <li>🚀 Join the Winners Circle</li>
                </ul>
              </div>
            }
            image="/img/ethereal_game.jpg"
            className="!bg-blue-950"
          />
        </section>
        <section className="space-y-6">
          <Badge title="Ethereal Bonuses & Gifts" />
          <HomeCard
            title="Start With 5GB Free — Just for Joining"
            description={
              <div>
                <p className="font-extrabold text-gray-50">
                  Welcome to Ethereal, where rewards start from Day One.
                </p>
                <p className="text-gray-300">
                  Enjoy 5GB of data on your preferred network when you sign up.
                  Whether you're streaming, creating, or sharing—we make sure
                  you're powered up and ready to explore.
                </p>
                <ul>
                  <li>
                    ⚡ No hidden charges. No gimmicks. Just a warm welcome.
                  </li>
                  <li>🌐 Activate your Free Data Now</li>
                </ul>
              </div>
            }
            image="/img/ethereal_a.jpg"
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
            className="!bg-indigo-950"
          />
          <HomeCard
            title="Earn Passively in Both Directions"
            description={
              <div>
                <p>
                  Ethereal rewards smart growth. Not just yours—but your
                  network's too.
                </p>
                <ul>
                  <li>
                    👑 Earn a % from your superior's success (when they earn,
                    you grow)
                  </li>
                  <li>
                    🤝 Earn from your team's progress (helping others boosts you
                    too)
                  </li>
                  <li>⛓️ Build a loop of collective income</li>
                </ul>
                <p>It's not a pyramid. It's a cycle of growth.</p>
              </div>
            }
            image="/img/ethereal_j.jpg"
          />
        </section>
        <section className="space-y-6">
          <Badge title="Ethereal Blueprints" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <HomeCard
              title="The Ethereal Reward Blueprint"
              description={
                <div>
                  <p>
                    This is more than points and prizes. It's a structured path
                    to digital prosperity.
                  </p>
                  <p>📌 Earn rewards for:</p>
                  {(isClient && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      {["Creating", "Sharing", "Engaging", "Referring"].map(
                        (item, i) => (
                          <Glow cut={false} blur={false} key={i}>
                            <div
                              key={i}
                              className={classNames(
                                "w-full rounded-lg border px-4 py-3 text-center text-xs text-white",
                                _.sample([
                                  "bg-red-700",
                                  "bg-amber-800",
                                  "bg-black",
                                  "bg-gray-700",
                                ]),
                              )}
                            >
                              <strong className="!text-xs">{item}</strong>
                            </div>
                          </Glow>
                        ),
                      )}
                    </div>
                  )) || <>Creating, Sharing, Engaging, and Referring</>}
                </div>
              }
            />
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/img/ethereal_standard.jpg"
                alt="Ethereal Standard Plan"
                width={2048}
                className="rounded-2xl md:rounded-3xl"
                height={2560}
              />
              <Image
                src="/img/ethereal_extra.jpg"
                className="rounded-2xl md:rounded-3xl"
                alt="Ethereal Extra Plan"
                width={2048}
                height={2560}
              />
            </div>
          </div>
        </section>
        <section className="space-y-6">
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
          <section className="glass space-y-8 !bg-orange-950 py-12">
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
          <Badge title="Ethereal: Blog Knowledge Vault" />

          <div className="relative">
            <Slick
              {...{
                infinite: true,
                dots: true,
                arrows: false,
                pauseOnHover: true,
                autoplay: true,
                autoplaySpeed: 2500,
                onSwipe(swipeDirection) {
                  console.log("i am swipe");
                },
              }}
            >
              {blog &&
                blog.map((item, i) => (
                  <GlassCard
                    key={i}
                    description={stripHtml(
                      _.truncate(item?.content ?? "", {
                        length: 300,
                        omission: "",
                      }).trim(),
                    ).trim()}
                    slug={item.slug}
                    title={item.title}
                  />
                ))}
            </Slick>
          </div>
        </section>
        <HrefOnlyLink target="_blank">
          <Image
            src="/img/ethereal_p.jpg"
            alt="Ethereal Solution"
            width={1266}
            height={1280}
          />
        </HrefOnlyLink>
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
      <Image
        alt={`${title} Image - Ethereal`}
        src={img}
        className={classNames(
          "h-full w-full rounded-t-xl object-cover shadow-md shadow-gray-800",
          {
            "max-h-48": type != "full",
            "!rounded-none": type == "bottom",
          },
        )}
        width={1024}
        height={1080}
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
  className,
}: {
  title: string;
  description?: ReactNode;
  image?: string;
  blur?: boolean;
  className?: string;
}) => {
  return (
    <section className={classNames("glass section", className)}>
      <h2 className={classNames(oxanium.className, "title text-center")}>
        {title}
      </h2>
      <div
        className={classNames("grid grid-cols-1 items-center gap-x-6 gap-y-3", {
          "md:grid-cols-1": !image,
          "md:grid-cols-2": image,
        })}
      >
        <div
          className={classNames(
            roboto.className,
            "section-description font-medium",
          )}
        >
          {description}
        </div>
        {image && (
          <HrefOnlyLink target="_blank" className="mx-auto">
            <Glow blur={blur}>
              <Image
                src={image}
                alt="Ethereal Main Image"
                className="bg-background mx-auto max-h-72 w-full rounded-lg"
                width={1024}
                height={1280}
              />
            </Glow>
          </HrefOnlyLink>
        )}
      </div>
    </section>
  );
};
const HomeLeaderboard = () => {
  const { data, isFetching } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: (): Promise<
      { username?: string; image?: string; level?: string; score?: string }[]
    > =>
      new Promise((resolve, reject) => {
        const memberArray = [];
        for (let index = 0; index < 25; index++) {
          memberArray[index] = {
            username: faker.internet.displayName(),
            image: faker.image.avatarGitHub(),
            level: faker.number.int({ min: 20, max: 30 }).toLocaleString(),
            score: faker.number
              .int({
                min: 50,
                max: (index + 1) * 1000,
              })
              .toLocaleString(),
          };
        }
        resolve(
          _.orderBy(
            memberArray,
            (item) => parseInt(item?.score?.replace(/,/g, "")),
            "desc",
          ),
        );
      }),
    placeholderData: [],
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
  return (
    <div className="glass !rounded-t-3xl !rounded-b-none !bg-amber-950 pt-8">
      <h3 className={classNames(oxanium.className, "title text-center")}>
        Leaderboard 🏆
      </h3>
      <div className="space-y-7">
        <div className="grid h-72 grid-cols-3 items-stretch justify-start gap-0 overflow-hidden p-2">
          {data &&
            _.at(data.slice(0, 3), [1, 0, 2]).map((item, i) => (
              <div
                key={i}
                className={classNames("relative mx-auto flex w-full flex-col")}
              >
                <div className={classNames({ "h-32": i !== 1 })}></div>
                {i === 1 && <div className="text-center text-3xl">👑</div>}
                <div
                  className={classNames(
                    "lb-cut mx-auto flex h-16 w-16 flex-col items-center gap-3 rounded-full p-1",
                    {
                      "border border-blue-600 bg-blue-600": i === 0, // 2nd place
                      "border border-yellow-500 bg-yellow-500": i === 1, // 1st place
                      "border border-green-600 bg-green-600": i === 2, // 3rd place
                    },
                  )}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                    {item?.image && (
                      <Image
                        src={item?.image || ""}
                        alt={`${item?.username}`}
                        width={36}
                        height={36}
                        className="h-full w-full rounded-full border"
                      />
                    )}
                  </div>
                </div>
                <div
                  className={classNames(
                    "-mt-10 flex h-full w-full flex-col items-center justify-start rounded-t-2xl px-3 pt-15 text-center text-sm",
                    {
                      "bg-gray-500/20": i !== 1,
                      "bg-gray-500/55": i === 1,
                    },
                  )}
                >
                  <span className="block font-bold break-all whitespace-break-spaces">
                    @{item?.username?.toLowerCase()}
                  </span>
                  <span
                    className={classNames("block font-mono font-semibold", {
                      "text-blue-600": i === 0,
                      "text-yellow-500": i === 1,
                      "text-green-600": i === 2,
                    })}
                  >
                    Level {item.level}
                    <br />
                    {item?.score}
                  </span>
                  <span className="ml-2 text-3xl">
                    {i === 1 && "🥇"}
                    {i === 0 && "🥈"}
                    {i === 2 && "🥉"}
                  </span>
                </div>
              </div>
            ))}
        </div>
        <div className="flex max-h-64 flex-col gap-y-0 overflow-auto rounded-t-3xl bg-gray-500/55 py-0.5">
          {data &&
            data.slice(3).map((item, i) => {
              return (
                <div key={i} className="shadow shadow-gray-300/25">
                  <div
                    key={i}
                    className="flex cursor-pointer items-center justify-between gap-5 px-6 py-4 hover:bg-gray-500/25"
                  >
                    <div className="flex gap-5">
                      {item?.image && (
                        <Image
                          src={item?.image || ""}
                          alt={`${item?.username} profile image`}
                          width={512}
                          height={512}
                          className="h-10 w-10 rounded-full"
                        />
                      )}
                      <div className="text-sm font-bold">
                        <p>@{item?.username}</p>
                        <p className="font-medium">Level {item?.level}</p>
                      </div>
                    </div>
                    <p className="font-bold underline decoration-dotted underline-offset-2">
                      {item.score}
                    </p>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export const Marquee = () => {
  const generateMessage = () => {
    const generatePersonnelID = () => {
      return _.sample([
        faker.internet.displayName(),
        `${_.sample(["080", "081", "070", "090", "091"])}${faker.string.numeric(8)}`.replace(
          /^(\d{3})\d{6}(\d{2})$/,
          "$1******$2",
        ),
        `@${faker.internet.displayName({ firstName: faker.person.firstName() })}`,
      ]) as string;
    };
    const generatePrice = (max: number, min: number) => {
      const amount = Number(
        faker.finance.amount({
          max,
          min,
          autoFormat: false,
          dec: 0,
        }),
      );
      return `₦${(amount >= 100000
        ? Math.round(amount / 100000) * 100000
        : amount
      ).toLocaleString("en-NG")}`;
    };
    const events = [
      () =>
        `<strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> just registered.`,
      () =>
        `<strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> received a gift.`,
      () =>
        `<strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> withdrew <strong class="underline decoration-dotted underline-offset-2">${generatePrice(1000000, 20000)}</strong> to <strong class="underline decoration-dotted underline-offset-2">${faker.finance.accountNumber()}</strong>.`,
      () =>
        `<strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> joined the new ${_.sample(
          ["Tiktok", "Snapchat", "Instagram"],
        )} challenge.`,
      () =>
        `<strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> earned a badge.`,
      () =>
        `<strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> completed a streak.`,
      () =>
        `<strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> referred <strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> and earned the commission of <strong class="underline decoration-dotted underline-offset-2">${generatePrice(3000, 1500)}</strong>.`,
      () =>
        `<strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> unlocked a new level.`,
      () =>
        `<strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> won a prize.`,
      () =>
        `<strong class="underline decoration-dotted underline-offset-2">${generatePersonnelID()}</strong> shared a post.`,
    ];
    return events[6]();
    return events[Math.floor(Math.random() * events.length)]();
  };

  const [messages, setMessages] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Add a new message every few seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setMessages((prev) => [...prev, generateMessage()]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="marquee bg-main-800 w-full overflow-hidden py-2 text-white">
      <div
        ref={containerRef}
        className="animate-marquee flex gap-8 whitespace-nowrap"
      >
        {messages.map((text, idx) => (
          <span
            key={idx}
            className={classNames(
              cousine.className,
              "inline-block text-sm tracking-wider",
            )}
            dangerouslySetInnerHTML={{ __html: text }}
          />
        ))}
      </div>
    </div>
  );
};
