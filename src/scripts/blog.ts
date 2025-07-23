import app from "@/../package.json";
import { collection, doc, getDocs } from "firebase/firestore";
import fs from "fs";
import path from "path";
import { firestore } from "../app/config";

async function fetchSlugs() {
    const blogs = collection(firestore, "blogs");
    const keyBlogCollection = collection(doc(blogs, app.key), "blogs");
    const snapshot = await getDocs(keyBlogCollection);

    const slugs = snapshot.docs.map((doc) => {
        const blog = doc.data();
        return {
            slug: blog.slug || doc.id,
            title: blog.title,
            content: blog.content,
            createdAt: blog.createdAt,
            updatedAt: blog.updatedAt,
            images: blog.images || {},
        };
    });

    fs.writeFileSync(
        path.join(process.cwd(), "src/app/blog/[slug]/blogs.json"),
        JSON.stringify(slugs, null, 2)
    );

    console.log("✅ Blog slugs exported.");
}

fetchSlugs();
