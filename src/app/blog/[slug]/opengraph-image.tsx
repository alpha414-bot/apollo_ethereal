import app from "@/../package.json";
import { fetchBlogInfo } from "@/app/_modules/query";
import { fm, stripHtml } from "@/app/_modules/utils";
import classNames from "classnames";
import _ from "lodash";
import moment from "moment";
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

export default async function Image(props: any) {
  try {
    const { params } = props;
    const data = await fetchBlogInfo((data: any) => data, (await params).slug);

    const logoSrc = await fetchAsset("img/logo/logo_h_t.png");
    const config: any = {
      fonts: [
        {
          name: "Main",
          data: await loadGoogleFont("Roboto Condensed"),
          style: "normal",
        },
        {
          name: "LinkFont",
          data: await loadGoogleFont("Poppins"),
          style: "normal",
        },
      ],
    };
    if (data) {
      const image = _.find(
        data?.images?.srcset,
        (e) => Number(e?.width) == 3000,
      )?.path?.replace("assets/", "");
      return new ImageResponse(
        (
          <div
            tw="flex flex-col w-full h-full items-center py-12 bg-white relative rounded-2xl"
            style={{ justifyContent: "space-around", fontFamily: "Main" }}
          >
            <div tw="flex flex-col items-center justify-center px-12">
              {/* <p tw="text-8xl font-bold text-[#3edc06] mr-2">Ethereal</p> */}
              <div tw="flex flex-col items-center px-32">
                <div
                  tw="flex items-center justify-center"
                  style={{ marginBottom: 24 }}
                >
                  <img
                    src={image ? `${app.backend_media_url}/${image}` : logoSrc}
                    tw={classNames(
                      "h-52 rounded-lg",
                      !image
                        ? _.sample([
                            "bg-red-500",
                            "bg-blue-500",
                            "bg-amber-500",
                            "bg-purple-500",
                            "bg-black",
                          ])
                        : "",
                    )}
                  />
                </div>
                <div tw="flex flex-col text-center" style={{ gap: 12 }}>
                  <span tw="text-3xl font-bold text-gray-900">
                    {_.upperFirst(data.title)}
                  </span>
                  <span tw="text-gray-600">
                    {stripHtml(
                      _.truncate(data?.content ?? "", {
                        length: 300,
                        omission: "...",
                      }).trim(),
                    ).trim()}
                  </span>
                  <div tw="flex flex-col items-center justify-center">
                    <span tw="mb-4">
                      {moment(fm(data?.createdAt)).format("Do MMMM YYYY h:mma")}
                    </span>
                    <span>
                      Last Modified: {moment(fm(data?.updatedAt)).fromNow()}
                    </span>
                  </div>
                </div>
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
