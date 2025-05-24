import Link from "next/link";
import { ReactNode } from "react";

interface GlassPropsInterface {
  description: ReactNode;
  slug: string;
  title: string;
}

export default function GlassCard({
  description,
  slug,
  title,
}: GlassPropsInterface) {
  return (
    <Link href={`/blog/${slug}`} target="_blank">
      <div
        className={`glass-container relative w-full cursor-pointer overflow-hidden rounded-2xl md:rounded-3xl`}
      >
        <div className="glass-card">
          <div className="glass-front glass-details !transform-none px-5">
            <div className="space-y-4 text-sm">
              <h3 className="text-2xl !uppercase underline decoration-dotted underline-offset-4">
                {title}
              </h3>
              <div>{description}</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
