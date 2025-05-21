import classNames from "classnames";
import React, { ReactNode, useState } from "react";

interface GlassPropsInterface {
  description: ReactNode;
  image: string;
  title: string;
}

export default function GlassCard({
  description,
  image,
  title,
}: GlassPropsInterface) {
  const [flipMe, setFlipMe] = useState<boolean>(false);
  return (
    <div
      className={`glass-container group relative w-full cursor-pointer overflow-hidden rounded-2xl md:rounded-3xl lg:max-h-[40rem]`}
      onClick={() => {
        setFlipMe((state) => !state);
      }}
      onMouseLeave={() => {
        setFlipMe(false);
      }}
    >
      <div className="glass-card">
        <div className="glass-front glass-details !min-h-[30em] !transform-none px-5">
          <div className="space-y-2 text-sm">
            <h3 className="title !uppercase underline decoration-dotted underline-offset-4">
              {title}
            </h3>
            {description}
          </div>
          <div className="bg-main-500 flex h-full w-full flex-1/2 items-center justify-center rounded-xl py-6 text-3xl font-bold">
            Click Me!
          </div>
        </div>
        <div
          className={classNames("glass-back absolute", {
            "rotate-y-0 transform-gpu transition-all delay-75 duration-700 ease-in-out":
              flipMe,
          })}
        >
          <div
            className="absolute inset-0 mx-auto h-full w-full rounded-2xl bg-size-[90%_auto] bg-fixed bg-clip-border bg-center bg-no-repeat bg-origin-border !p-0"
            // className="overflow absolute inset-0 h-full w-full mx-auto bg- rounded-2xl bg-[90%,95%] bg-center bg-no-repeat !p-0"
            style={{ backgroundImage: `url("${image}")` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
