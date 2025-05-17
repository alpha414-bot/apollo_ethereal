"use client";

import classNames from "classnames";
import Link from "next/link";
import {
  HTMLAttributeAnchorTarget,
  ReactNode,
  useEffect,
  useState,
} from "react";
// import { useAgentInfo } from "../_modules/client";

export default function Href({
  children,
  target,
  name = "whatsapp_link",
  className,
}: {
  children: ReactNode;
  target?: HTMLAttributeAnchorTarget;
  name?:
    | "phone"
    | "whatsapp_link"
    | "whatsapp_channel_link"
    | "telegram_link"
    | "tiktok_link";
  className?: string;
}) {
  const { data, isFetching } = {
    data: { whatsapp_link: "https://wa.me" } as any,
    isFetching: false,
  };
  // const { data, isFetching } = useAgentInfo();,,
  const [href, setHref] = useState("");
  useEffect(() => {
    if (!!data) {
      setHref(data[name]);
    }
  }, [data, isFetching]);
  return (
    <Link
      href={href}
      className={classNames(className)}
      onClick={() => gtag_report_conversion()}
      target={target}
    >
      {children}
    </Link>
  );
}
