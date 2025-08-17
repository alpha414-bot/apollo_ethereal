"use client";
import app from "@/../package.json";
import _ from "lodash";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HrefOnlyLink from "./HrefOnly";
import PoweredBy from "./poweredby";

export default function Footer() {
  const pathname = usePathname()
  return (
    !pathname.startsWith("/agent") && (
      <>
        <footer className="from-main-600 to-main-700 text-main-50 space-y-12 rounded-none bg-gradient-to-tl from-25% pt-12 pb-32 text-center text-base md:pb-7">
          <div className="hidden space-y-2">
            <p className="text-lg font-semibold underline underline-offset-4">
              Contact Us:
            </p>
            <section
              id="contact"
              className="flex flex-wrap items-center justify-center gap-5 text-gray-50"
            >
              <HrefOnlyLink className="social-links" target="_blank">
                <i className="fa-brands fa-whatsapp block text-xl"></i>
              </HrefOnlyLink>
              <HrefOnlyLink
                name="telegram_link"
                className="social-links"
                target="_blank"
              >
                <i className="fa-brands fa-telegram block text-xl"></i>
              </HrefOnlyLink>
              <HrefOnlyLink
                name="tiktok_link"
                target="_blank"
                className="social-links"
              >
                <i className="fa-brands fa-tiktok block text-xl"></i>
              </HrefOnlyLink>
              <HrefOnlyLink
                name="whatsapp_channel_link"
                target="_blank"
                className="social-links"
              >
                <i className="fa-solid fa-user-group block text-xl"></i>
              </HrefOnlyLink>
            </section>
          </div>
          <Link href={"/"} className="mx-auto hidden">
            <Image
              src="/img/logo/logo_h_t.png"
              alt="Ethereal Logo"
              width={240}
              height={120}
              className="h-22 w-auto"
            />
          </Link>
          <div className="space-y-0.5">
            <p className="text-center">All rights reserved</p>
            <p className="text-center">
              <strong>@{_.upperFirst(app.name)} {new Date().getFullYear()}</strong>
            </p>
          </div>
        </footer>
        <PoweredBy className="" />
      </>
    )
  );
}
