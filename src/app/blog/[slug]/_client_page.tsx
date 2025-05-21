"use client";
import app from "@/../package.json";
import Spinner from "@/app/_components/spinner";
import { useBlogInfo } from "@/app/_modules/client";
import { fm } from "@/app/_modules/utils";
import classNames from "classnames";
import _ from "lodash";
import moment from "moment";
import Image from "next/image";
import { useEffect, useState } from "react";
import { BlogKeyword } from "../_client_page";

export default function ClientBlogPreviewPage({ slug }: { slug: string }) {
  const { data, isFetched, isFetching } = useBlogInfo(slug);
  useEffect(() => {
    if (isFetched && !data?.title) {
      window.location.href = "/not-found";
    }
  }, [data, isFetched, isFetching]);
  const [blogUrl, setBlogUrl] = useState<string | null>(null);
  const image = _.find(
    data?.images?.srcset,
    (e) => Number(e?.width) == 3000,
  )?.path?.replace("assets/", "");
  useEffect(() => {
    if (typeof window !== "undefined") {
      setBlogUrl(window.location.href);
    }
  }, []);
  return (
    <>
      {isFetching ||
        (!isFetched && (
          <div className="flex min-h-[30vh] items-center justify-center">
            <Spinner />
          </div>
        )) || (
          <>
            <main
              className={classNames("main space-y-8", {
                hidden: isFetching || !isFetched,
              })}
            >
              {image && (
                <Image
                  src={`${app.backend_media_url}/${image}`}
                  className="!hidden"
                  alt={`${data?.keywords}`}
                  width={2000}
                  height={1600}
                />
              )}
              <div
                className={classNames(
                  "relative h-96 w-full overflow-hidden rounded-3xl bg-white bg-top bg-no-repeat shadow shadow-gray-600",
                  {
                    "bg-contain": !image,
                    "bg-cover": !!image,
                  },
                )}
                style={{
                  backgroundImage: `url(${image ? `${app.backend_media_url}/${image}` : "/img/logo/logo_h_t.png"})`,
                }}
              >
                <div className="bg-main-950/75 absolute inset-0 z-20 flex flex-col justify-end gap-y-2 px-4 py-6 md:px-12">
                  <h1 className="text-3xl font-black md:text-5xl md:leading-[3.5rem]">
                    <strong>{data?.title}</strong>
                  </h1>
                  <div className="flex flex-col items-start justify-between gap-2 text-gray-300 md:flex-row md:items-center">
                    <div className="font-medium">
                      <span>Last Modified: </span>
                      <span className="underline decoration-dotted underline-offset-4">
                        {moment(fm(data?.updatedAt)).fromNow()}
                      </span>
                    </div>
                    <div className="font-medium">
                      <span>
                        {moment(fm(data?.createdAt)).format(
                          "Do MMMM YYYY h:mma",
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 items-center md:grid-cols-12">
                {blogUrl && (
                  <div className="mb-4 flex flex-col items-center gap-x-6 gap-y-4 text-gray-300 md:mb-0 md:flex-col">
                    <p className="me-3 text-xl font-bold md:mb-4 md:-rotate-90">
                      Share
                    </p>
                    <div className="flex flex-row items-center gap-6 md:flex-col">
                      <a
                        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(blogUrl)}&text=${encodeURIComponent(data?.title ?? "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-main-500"
                      >
                        <i className="fa-brands fa-x-twitter fa-2xl md:fa-xl"></i>
                      </a>
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(blogUrl)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-main-500"
                      >
                        <i className="fa-brands fa-facebook fa-2xl md:fa-xl"></i>
                      </a>
                      <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(blogUrl)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-main-500"
                      >
                        <i className="fa-brands fa-linkedin fa-2xl md:fa-xl"></i>
                      </a>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(data?.title + " " + blogUrl)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-main-500"
                      >
                        <i className="fa-brands fa-whatsapp fa-2xl md:fa-xl"></i>
                      </a>
                    </div>
                  </div>
                )}
                <div
                  className="rich-editor col-span-11 space-y-7 text-xl text-white"
                  dangerouslySetInnerHTML={{ __html: data?.content ?? "" }}
                />
              </div>
              <div className="flex flex-wrap gap-x-2 gap-y-2">
                {data?.keywords &&
                  _.split(data.keywords, ",").map((item, i) => (
                    <BlogKeyword key={i} text={item} />
                  ))}
              </div>
            </main>
          </>
        )}
    </>
  );
}
