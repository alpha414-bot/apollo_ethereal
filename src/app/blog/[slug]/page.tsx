import app from "@/../package.json";
import { fm, stripHtml } from "@/app/_modules/utils";
import _ from "lodash";
import moment from "moment";
import { Metadata } from "next";
import Script from "next/script";
import { BlogPosting, WithContext } from "schema-dts";
import ClientBlogPreviewPage from "./_client_page";
// Preloaded static blog data
import { Timestamp } from "firebase/firestore";
import allBlogs from "./blogs.json";

export async function generateStaticParams() {
  return allBlogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const blog = allBlogs.find((b: any) => b.slug === params.slug);
  if (!blog) return { title: "" };

  return {
    title: blog.title,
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
      images: `/opengraph-image.png`,
      type: "website",
      url: `${app.BASE_URL}/blog`,
      countryName: "Nigeria",
      siteName: "Ethereal",
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const slug = params.slug;
  const data = allBlogs.find((b: any) => b.slug === slug);

  const image = _.find(data?.images?.srcset, (e) => Number(e?.width) == 3000)?.path;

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
          datePublished: moment(fm(data?.createdAt as Timestamp)).toISOString(),
          dateModified: moment(fm(data?.updatedAt as Timestamp)).toISOString(),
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
