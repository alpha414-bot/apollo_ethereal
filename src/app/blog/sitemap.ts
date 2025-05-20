import app from "@/../package.json";
import { collection, doc, getDocs } from "firebase/firestore";
import { MetadataRoute } from "next";
import { firestore } from "../config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = collection(firestore, "blogs");
  const keyBlogCollection = collection(doc(blogs, app.key), "blogs");
  const snapshot = await getDocs(keyBlogCollection);
  return snapshot.docs.map((doc) => {
    const data = doc.data() as BlogInterface;
    const slug = data.slug || doc.id;
    return {
      url: `${app.BASE_URL}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
      images: data.images
        ? data.images.srcset.map(
            (e) =>
              `${app.backend_media_url}/${e?.path?.replace("assets/", "")}`,
          )
        : [],
    };
  });
}
