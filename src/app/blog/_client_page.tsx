"use client";
import app from "@/../package.json";
import SliderArrow from "@/app/_components/sliderarrow";
import Spinner from "@/app/_components/spinner";
import {
  featureBlogInt,
  useBlogs,
  useInfiniteBlog,
} from "@/app/_modules/client";
import { fm, stripHtml } from "@/app/_modules/utils";
import classNames from "classnames";
import _ from "lodash";
import moment from "moment";
import Link from "next/link";
import { FC, useState } from "react";
import Slick from "../_components/slider";

export const BlogKeyword = ({ text }: { text: string }) => {
  return (
    <span className="bg-main-200 rounded-md px-2 text-xs text-gray-700">
      <strong>{_.trim(text)}</strong>
    </span>
  );
};

const BlogItem: FC<BlogItemInterface> = ({
  align = "col",
  title,
  content,
  keywords = app.keywords.join(", "),
  slug,
  createdAt,
  updatedAt,
  images,
}) => {
  const [showTitleLength, setShowTitleLength] = useState<boolean>(false);
  const image = _.find(
    images?.srcset,
    (e) => Number(e?.width) == 3000,
  )?.path?.replace("assets/", "");
  return (
    <Link
      href={`/blog/${slug}`}
      rel="follow"
      className={classNames(
        "mx-2 grid rounded-xl p-0 shadow-xs shadow-gray-400",
        {
          "my-2 grid-cols-1 items-stretch": align == "col",
          "grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:border md:border-gray-400":
            align == "row",
        },
      )}
      onMouseEnter={() => {
        setShowTitleLength(true);
      }}
      onMouseLeave={() => {
        setShowTitleLength(false);
      }}
    >
      <div
        className={classNames("relative bg-white", {
          "rounded-t-xl": align == "col",
          "rounded-tl-xl rounded-tr-xl rounded-bl-none md:rounded-tr-none md:rounded-bl-xl":
            align == "row",
        })}
      >
        <div
          className={classNames(
            "bg-main-300/75 w-full bg-center bg-no-repeat",
            {
              "h-72 rounded-t-xl": align == "col",
              "h-full min-h-72 rounded-tl-xl rounded-tr-xl rounded-bl-none md:min-h-auto md:rounded-tr-none md:rounded-bl-xl":
                align == "row",
              "bg-cover": image,
              "bg-[50%,50%]": !image,
            },
          )}
          style={{
            backgroundImage: `url(${image ? `${app.backend_media_url}/${image}` : "/img/logo/logo_h_t.png"})`,
          }}
        ></div>
      </div>
      <div className="space-y-2 px-3 py-3 text-gray-100">
        <h2 className="text-2xl font-extrabold transition-all duration-150 ease-linear">
          {align == "col" && !showTitleLength
            ? _.truncate(title, {
                length: 30,
                omission: "...",
                separator: ",",
              })
            : title}
        </h2>
        <div>
          {_.truncate(stripHtml(content), {
            length: align == "col" ? 100 : 250,
            omission: "...",
          })}
        </div>
        <div className="bg-main-500 shadow-main-300 inline-block self-end rounded-md px-2 text-sm text-gray-700 shadow-sm">
          <strong>{moment(fm(createdAt)).format("Do MMMM YYYY h:mma")}</strong>
        </div>
        <div className="flex flex-wrap gap-x-0.5 gap-y-2">
          {keywords &&
            _.take(_.split(keywords, ","), 5).map((item, i) => (
              <BlogKeyword key={i} text={item} />
            ))}
        </div>
        <div className="hidden">
          <h1>Important Keywords</h1>
          <p>{keywords}</p>
        </div>
      </div>
    </Link>
  );
};

export default function ClientBlogPage() {
  const { data: featuredBlogData, isFetching: featuredBlogDataIsFetching } =
    useBlogs(featureBlogInt);
  const {
    data: editorBlogData,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteBlog();

  return (
    <section
      className={classNames("main", {
        "flex min-h-[50vh] w-full items-center justify-center":
          featuredBlogDataIsFetching,
      })}
    >
      {(featuredBlogDataIsFetching && <Spinner />) || (
        <main className="space-y-8">
          <div className="space-y-1.5">
            <h2 className="text-main-500 text-3xl font-extrabold underline decoration-dotted underline-offset-4">
              Featured Blogs
            </h2>
            <p className="text-base font-medium text-white">
              Learn more about nuviastream and how to make effective use of it.
            </p>
            {(featuredBlogData && featuredBlogData.length > 0 && (
              <div className="group relative mt-6 w-full text-white">
                <Slick
                  {...{
                    cssEase: "linear",
                    infinite: false,
                    arrows: true,
                    dots: false,
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    responsive: [
                      {
                        breakpoint: 1024,
                        settings: {
                          slidesToShow: 3,
                          slidesToScroll: 3,
                          infinite: true,
                          dots: true,
                        },
                      },
                      {
                        breakpoint: 600,
                        settings: {
                          slidesToShow: 2,
                          slidesToScroll: 2,
                        },
                      },
                      {
                        breakpoint: 480,
                        settings: {
                          slidesToShow: 1,
                          slidesToScroll: 1,
                        },
                      },
                    ],
                    nextArrow: (
                      <SliderArrow
                        type="next"
                        arrowClassName="block animate-slideright md:!-right-9"
                      />
                    ),
                    prevArrow: (
                      <SliderArrow
                        type="prev"
                        arrowClassName="block animate-slideleft md:!-left-9"
                      />
                    ),
                    customPaging: () => <></>,
                    appendDots: (dots: React.ReactNode[]) => (
                      <div>
                        <ul className="custom-slick-dot">{dots}</ul>
                      </div>
                    ),
                  }}
                >
                  {featuredBlogData.map((item, index) => (
                    <BlogItem key={index} {...item} />
                  ))}
                </Slick>
              </div>
            )) || (
              <div className="mt-5 rounded-lg bg-gray-700 px-4 py-3 text-center text-lg font-bold">
                <p>No Blog Found</p>
              </div>
            )}
          </div>
          {editorBlogData && editorBlogData?.pages?.length > 0 && (
            <div className="space-y-1.5">
              <h2 className="text-main-500 text-3xl font-extrabold underline decoration-dotted underline-offset-4">
                Editor's List
              </h2>
              <div className="space-y-4 py-3 transition-all duration-500 ease-in-out">
                {editorBlogData.pages.map((page) =>
                  page.map((item, index) => (
                    <BlogItem key={index} align="row" {...item} />
                  )),
                )}
                {hasNextPage && (
                  <button
                    type="button"
                    className="btn !block !mx-auto mt-6"
                    onClick={() => fetchNextPage()}
                  >
                    Load More
                  </button>
                )}
              </div>
            </div>
          )}
        </main>
      )}
    </section>
  );
}
