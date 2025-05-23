import app from "@/../package.json";
import _ from "lodash";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function fetchAsset(path: string) {
  // const nodeenv = process.env.NODE_ENV
  const logoData = await readFile(join(process.cwd(), `public/${path}`));
  const logoSrc = Uint8Array.from(logoData).buffer;
  return logoSrc as any;
}

async function loadGoogleFont(font: string, text: string = "Hello World!") {
  const url = `https://fonts.googleapis.com/css2?family=${font}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const resource = css.match(
    /src: url\((.+)\) format\('(opentype|truetype)'\)/,
  );

  if (resource) {
    const response = await fetch(resource[1]);
    if (response.status == 200) {
      return await response.arrayBuffer();
    }
  }

  throw new Error("failed to load font data");
}

export function generateImageMetadata() {
  return [
    {
      id: "not-found",
    },
    {
      id: "home",
    },
    {
      id: "about",
    },
    {
      id: "blog",
    },
    {
      id: "downloads",
    },
    {
      id: "register",
    },
  ];
}

export default async function Image({ id }: { id: string }) {
  try {
    const logoSrc = await fetchAsset("img/logo/logo_h_t.png");
    const googlePlayLogo = await fetchAsset("img/google_play.png");
    const appeStoreLogo = await fetchAsset("img/apple_store.png");
    const config: any = {
      fonts: [
        {
          name: "Main",
          data: await loadGoogleFont("UnifrakturMaguntia"),
          style: "normal",
        },
        {
          name: "LinkFont",
          data: await loadGoogleFont("Poppins"),
          style: "normal",
        },
      ],
    };
    if (
      id == "home" ||
      id == "about" ||
      id == "blog" ||
      id == "downloads" ||
      id == "register"
    ) {
      const url = {
        home: {
          url: "/",
          title: "Home",
          description:
            "Use social tools to earn daily. Monetize games, skills & content.",
        },
        about: {
          url: "/about",
          title: "About Us",
          description: "Learn more about Ethereal, and its community.",
        },
        blog: {
          url: "/blog",
          title: "Blog",
          description:
            "Tips on monetization & creativity. Stay updated with new features.",
        },
        downloads: {
          url: "/downloads",
          title: "Download App",
          description:
            "Access Ethereal on any device. Play, post, earn—all in one app",
        },
        register: {
          url: "/register",
          title: "Register",
          description:
            "Register now in just a minute. Earn daily from posting content",
        },
      };
      const data = url[id];
      return new ImageResponse(
        (
          <div
            tw="flex flex-col w-full h-full items-center py-12 bg-white relative rounded-2xl"
            style={{ justifyContent: "space-around", fontFamily: "Main" }}
          >
            <img
              src={logoSrc as any}
              tw="absolute h-24 bg-[#1d580f] rounded-md top-4 right-4 "
            />
            <div tw="flex flex-col items-center justify-center">
              <div tw="flex flex-col items-center text-center w-full">
                <div tw="flex flex-row justify-center items-center">
                  <p tw="text-8xl font-bold text-[#3edc06] mr-2">Ethereal</p>
                  <div tw="mx-7 bg-[#3edc06] h-full w-2"></div>
                  <p tw="text-5xl font-bold text-gray-600">
                    {_.upperFirst(data.title)}
                  </p>
                </div>
                <p tw="w-full text-center flex items-center justify-center">
                  {data.description}
                </p>
              </div>
              {id == "downloads" && (
                <div tw="flex flex-row">
                  <img src={googlePlayLogo} tw="w-44 mr-2" />
                  <img src={appeStoreLogo} tw="w-44" />
                </div>
              )}
            </div>

            <div tw="flex flex-col items-center justify-center">
              <p tw="text-2xl text-gray-800" style={{ fontFamily: "Main" }}>
                Visit At:
              </p>
              <div tw="-mt-2 bg-[#3edc06] flex items-center justify-center px-7">
                <p
                  tw="text-lg text-white text-center mr-4"
                  style={{ fontFamily: "LinkFont" }}
                >
                  {`${app.BASE_URL}${data.url}`}
                </p>
                <svg
                  {...{
                    tw: "h-10 w-10 text-white",
                  }}
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 12H5m14 0-4 4m4-4-4-4"
                  />
                </svg>
              </div>
            </div>
          </div>
        ),
        config,
      );
    } else {
      return new ImageResponse(
        (
          <div
            tw="flex flex-col w-full h-full items-center justify-center bg-white overflow-hidden relative rounded-2xl"
            style={{ fontFamily: "Main" }}
          >
            <img
              src={logoSrc as any}
              tw="absolute h-24 bg-[#1d580f] rounded-md top-4 right-4 "
            />
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="175"
              height="175"
              fill="#1d580f"
              viewBox="0 0 24 24"
            >
              <path
                fill-rule="evenodd"
                d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v5a1 1 0 1 0 2 0V8Zm-1 7a1 1 0 1 0 0 2h.01a1 1 0 1 0 0-2H12Z"
                clip-rule="evenodd"
              />
            </svg>
            <div tw="mt-2 text-4xl text-[#1d580f]">Page Not Found</div>
          </div>
        ),
        config,
      );
    }
  } catch (error: any) {
    console.log(error);
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}
