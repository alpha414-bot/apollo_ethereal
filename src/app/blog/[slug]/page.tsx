import app from "@/../package.json";
import { fetchBlogInfo } from "@/app/_modules/query";
import { fm, stripHtml } from "@/app/_modules/utils";
import _ from "lodash";
import moment from "moment";
import { Metadata } from "next";
import Script from "next/script";
import { BlogPosting, WithContext } from "schema-dts";
import ClientBlogPreviewPage from "./_client_page";

export async function generateMetadata({ params }: { params?: Promise<any> }) {
  const blog = await fetchBlogInfo((data: any) => data, (await params).slug);
  if (!blog) {
    return { title: "" } as Metadata;
  }
  return {
    title: `${blog.title} - Ethereal`,
    description: stripHtml(
      _.truncate(blog?.content ?? "", {
        length: 300,
        omission: "",
      }).trim(),
    ).trim(),
    alternates: {
      canonical: `/blog/${blog.slug}`,
    },
    openGraph: {
      siteName: "Ethereal",
      images: `/blog/${blog.slug}/opengraph-image`,
      type: "website",
      url: `${app.BASE_URL}/blog`,
      countryName: "Nigeria",
    },
  } as Metadata;
}

export default async function Page({ params }: { params: any }) {
  const slug = (await params).slug;
  const data = await fetchBlogInfo((data: any) => data, (await params).slug);
  const image = _.find(
    data?.images?.srcset,
    (e) => Number(e?.width) == 3000,
  )?.path;
  return (
    <>
      <Script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: data?.title,
          description: stripHtml(
            _.truncate(data?.content ?? "", {
              length: 150,
              omission: "",
            }).trim(),
          ),
          image: image
            ? _.map(
                data?.images?.srcset,
                (e) =>
                  `${app.backend_media_url}/${e.path?.replace("assets/", "")}`,
              )
            : [`${app.BASE_URL}/img/logo.svg`],
          url: `/blog/${slug}`,
          author: {
            "@type": "Person",
            name: "Alpha",
            url: "https://www.linkedin.com/in/miracle-adigun/",
          },
          datePublished: moment(fm(data?.createdAt)).toISOString(),
          dateModified: moment(fm(data?.updatedAt)).toISOString(),
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `/blog/${slug}`,
          },
        } as WithContext<BlogPosting>)}
      </Script>
      <ClientBlogPreviewPage slug={slug} />
    </>
  );
}
