import classNames from "classnames";
import { ReactNode } from "react";

export default function Glow({
  children,
  blur = true,
  cut = true,
}: {
  children: ReactNode;
  blur?: boolean;
  cut?: boolean;
}) {
  return (
    <div className="relative inline-flex h-auto w-auto items-start justify-start py-0.5 text-white">
      {/* Underlying Gradient Div*/}
      <div
        className={classNames(
          "animate-tilt to-main-500 via-main-200 absolute h-full w-full rounded-lg bg-gradient-to-br from-white",
          {
            blur: !!blur,
            "glow-cut": cut,
          },
        )}
      />
      {/* Our Main Div --- We use relative here so it shows above the gradient div*/}
      <div
        className={classNames(
          "relative inline-block h-auto w-auto overflow-hidden rounded-lg bg-transparent p-0",
          {
            "glow-cut": cut,
          },
        )}
      >
        {children}
      </div>
    </div>
  );
}
