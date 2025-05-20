import { FC } from "react";
import HrefOnlyLink from "./HrefOnly";

interface BadgeInterface {
  icon?: string;
  title: string;
}

const Badge: FC<BadgeInterface> = ({ icon = "fa-regular fa-clock", title }) => {
  return (
    <div className="flex items-center justify-center">
      <HrefOnlyLink className="mx-auto inline-block rounded-3xl border border-gray-300 bg-gray-950 !py-0">
        <mark className="h-full  bg-transparent">
          <div className="mx-auto inline-flex items-center gap-x-2  px-6 py-2 text-gray-300">
            <i className={icon}></i>
            <h3 role="status" className="text-sm capitalize">
              <strong>{title}</strong>
            </h3>
          </div>
        </mark>
      </HrefOnlyLink>
    </div>
  );
};

export default Badge;
