import classNames from "classnames";
import { ReactNode } from "react";

export default function Glow({
  children,
  blur = true,
}: {
  children: ReactNode;
  blur?: boolean;
}) {
  return (
    <div className="relative inline-flex h-auto w-auto items-start justify-start py-0.5 text-white">
      {/* Underlying Gradient Div*/}
      <div
        className={classNames(
          "animate-tilt via-main-200 to-main-500 absolute h-full w-full rounded-lg bg-gradient-to-br from-white",
          {
            blur: !!blur,
          },
        )}
      />
      {/* Our Main Div --- We use relative here so it shows above the gradient div*/}
      <div className="bg-transparent relative inline-block h-auto w-auto overflow-hidden rounded-lg p-0">
        {children}
      </div>
    </div>
  );
}
