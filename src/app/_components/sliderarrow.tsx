import classNames from "classnames";

export default function SliderArrow(props: {
  type: "next" | "prev";
  className?: string;
  arrowClassName?: string;
  iconClassName?: string;
  onClick?: any;
}) {
  const { type, arrowClassName, className, onClick, iconClassName } = props;
  return (
    <button
      type="button"
      className={classNames(
        "bg-main-600/60 shadow-main-400 absolute top-[50%] z-40 flex cursor-pointer items-center justify-center rounded-md p-1 text-3xl shadow-sm transition-all duration-100 ease-in-out",
        {
          "right-2": type == "next",
          "left-2": type == "prev",
          hidden: !!className?.includes("slick-disabled"),
          block: !className?.includes("slick-disabled"),
        },
        arrowClassName,
      )}
      onClick={onClick}
    >
      {(type == "prev" && (
        <svg
          className={classNames("h-7 w-7 text-white", iconClassName)}
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            d="m15 19-7-7 7-7"
          />
        </svg>
      )) || (
        <svg
          className={classNames("h-7 w-7 text-white", iconClassName)}
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            d="m9 5 7 7-7 7"
          />
        </svg>
      )}
    </button>
  );
}
