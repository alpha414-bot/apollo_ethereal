import app from "@/../package.json";
import _ from "lodash";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export default async function OpenGraphImage({ id }: { id: string }) {
  try {
    const logoSrc = await fetchAsset("img/logo.png");
    const googlePlayLogo = await fetchAsset("img/google_play.png");
    const appeStoreLogo = await fetchAsset("img/apple_store.png");
    const poppinsFontData = await fetch(
      "https://fonts.gstatic.com/s/poppins/v22/pxiByp8kv8JHgFVrLEj6V1s.ttf",
    ).then((res) => {
      return res.arrayBuffer();
    });
    const config: any = {
      fonts: [
        {
          name: "Poppins",
          data: poppinsFontData,
          style: "normal",
          weight: 900,
        },
      ],
    };

    if (id == "not-found") {
      return new ImageResponse(
        (
          <div tw="flex flex-col w-full h-full items-center justify-center bg-white overflow-hidden relative rounded-2xl">
            <img src={logoSrc as any} tw="w-16 h-16 absolute top-4 right-4 " />
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="175"
              height="175"
              fill="#000"
              viewBox="0 0 24 24"
            >
              <path
                fill-rule="evenodd"
                d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v5a1 1 0 1 0 2 0V8Zm-1 7a1 1 0 1 0 0 2h.01a1 1 0 1 0 0-2H12Z"
                clip-rule="evenodd"
              />
            </svg>
            <div tw="mt-2 text-4xl font-['Poppins']">Page Not Found</div>
          </div>
        ),
        config,
      );
    }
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
          description: "Welcome to nuviastream - Earn while you engage.",
        },
        about: {
          url: "/about",
          title: "About Us",
          description:
            "Learn more about nuviastream, and its community.",
        },
        blog: {
          url: "/blog",
          title: "Blog",
          description:
            "Read through our blog system to know how to make use of NUVIASTREAM as an online tool.",
        },
        downloads: {
          url: "/downloads",
          title: "Download App",
          description:
            "Download our mobile app and make use of its full fledge on mobile.",
        },
        register: {
          url: "/register",
          title: "Register",
          description: "Sign up and start earning on mobile app.",
        },
      };
      const data = url[id];
      return new ImageResponse(
        (
          <div
            tw="flex flex-col font-['Poppins'] w-full h-full items-center py-12 bg-white relative rounded-2xl"
            style={{ justifyContent: "space-around" }}
          >
            <img src={logoSrc as any} tw="w-16 h-16 absolute top-4 right-4 " />
            <div tw="flex flex-col items-center justify-center">
              <div tw="flex flex-col items-center text-center w-full">
                <div tw="flex flex-row justify-center items-center gap-2">
                  <p tw="text-8xl font-bold text-[#fe3543] mr-2">NUVIASTREAM</p>
                  <div tw="mx-7 bg-[#fe3543] h-full w-2"></div>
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
              <p tw="leading-0 text-2xl text-gray-800">Visit At:</p>
              <div tw="-mt-2 bg-[#fe3543] flex items-center justify-center px-7">
                <p tw="text-lg text-white text-center mr-4 underline">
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
    }
  } catch (error: any) {
    console.log(error);
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}
export async function fetchAsset(path: string) {
  const logoData = await readFile(join(process.cwd(), `public/${path}`));
  const logoSrc = Uint8Array.from(logoData).buffer;
  return logoSrc as any;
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
