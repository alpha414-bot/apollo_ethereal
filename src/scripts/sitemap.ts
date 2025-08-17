// scripts/generate-sitemap.ts
import app from "@/../package.json";
import { fm, urlPath } from "@/app/_modules/utils";
import { firestore } from "@/app/config";
import { collection, doc, getDocs } from "firebase/firestore";
import fs from "fs";
import moment from "moment";
import path from "path";


export const generateSitemap = async () => {
    const staticRoutes = [
        "",
        "about",
        "blog",
        "downloads",
        "signup"
    ];

    const staticXml = staticRoutes
        .map(
            (route) => `<url>
                            <loc>${urlPath(route)}</loc>
                            <lastmod>${moment().utc().format("YYYY-MM-DDTHH:mm:ssZ")}</lastmod>
                            <changefreq>yearly</changefreq>
                            <priority>1.0</priority>
                    </url>`,)
        .join("\n");
    const blogs = collection(firestore, "blogs");
    const keyBlogCollection = collection(doc(blogs, app.key), "blogs");
    const snapshot = await getDocs(keyBlogCollection);
    const blogXml = snapshot.docs
        .map((doc) => {
            const data = doc.data();
            const slug = data.slug || doc.id;
            return `
      <url>
        <loc>${app.BASE_URL}/blog/${slug}/</loc>
        <lastmod>${moment(fm(data.updatedAt)).format("YYYY-MM-DDTHH:mm:ssZ")}</lastmod>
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
        </urlset>
    `;

    fs.writeFileSync(path.resolve("public", "sitemap.xml"), fullSitemap.trim());
    console.log("✅ Sitemap generated!");
};

const generateRobotsTxt = () => {
    const content = `
User-agent: *
Disallow: /private/
Disallow: /agent/
Allow: /

Sitemap: ${urlPath("/sitemap.xml")}`.trim();

    fs.writeFileSync(path.resolve("public", "robots.txt"), content);
    console.log("✅ robots.txt generated!");
};

generateRobotsTxt();
generateSitemap();
