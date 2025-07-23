// scripts/generate-sitemap.ts
import app from "@/../package.json";
import { fm } from "@/app/_modules/utils";
import { firestore } from "@/app/config";
import { collection, doc, getDocs } from "firebase/firestore";
import fs from "fs";
import moment from "moment";
import path from "path";


const staticRoutes = [
    "",
    "signup",
    "downloads",
    "blog",
    "about",
];

const staticXml = staticRoutes
    .map(
        (path) => `
  <url>
    <loc>${app.BASE_URL}/${path}</loc>
    <lastmod>${new Date()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>`,
    )
    .join("\n");
export const generateSitemap = async () => {
    const blogs = collection(firestore, "blogs");
    const keyBlogCollection = collection(doc(blogs, app.key), "blogs");
    const snapshot = await getDocs(keyBlogCollection);
    const blogXml = snapshot.docs
        .map((doc) => {
            const data = doc.data();
            const slug = data.slug || doc.id;
            return `
      <url>
        <loc>${app.BASE_URL}/blog/${slug}</loc>
        <lastmod>${moment(fm(data.updatedAt)).format("YYYY-MM-DD")}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
      </url>
`;
        })
        .join("\n");

    const fullSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticXml.trim()}
${blogXml.trim()}
</urlset>`;

    fs.writeFileSync(path.resolve("public", "sitemap.xml"), fullSitemap.trim());
    console.log("✅ Sitemap generated!");
};

generateSitemap();
