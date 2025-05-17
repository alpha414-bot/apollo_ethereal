"use client";
import app from "@/../package.json";
import _ from "lodash";
import { useAgentInfo } from "../_modules/client";
import HrefOnlyLink from "./HrefOnly";

export default function Footer() {
  const { data } = useAgentInfo();
  return (
    <footer className="from-main-500 to-main-200 space-y-12 rounded-2xl bg-gradient-to-tl from-25% py-12 pb-32 text-center text-base text-black md:pb-7">
      <div className="space-y-2">
        <p className="text-lg font-semibold underline underline-offset-4">
          Contact Us:
        </p>
        <section
          id="contact"
          className="flex flex-wrap items-center justify-center gap-5 text-gray-50"
        >
          <HrefOnlyLink className="social-links" target="_blank">
            <i className="fa-brands fa-whatsapp block text-2xl"></i>
          </HrefOnlyLink>
          <HrefOnlyLink
            name="telegram_link"
            className="social-links"
            target="_blank"
          >
            <i className="fa-brands fa-telegram block text-2xl"></i>
          </HrefOnlyLink>
          <HrefOnlyLink
            name="tiktok_link"
            target="_blank"
            className="social-links"
          >
            <i className="fa-brands fa-tiktok block text-2xl"></i>
          </HrefOnlyLink>
          <HrefOnlyLink
            name="whatsapp_channel_link"
            target="_blank"
            className="social-links"
          >
            <i className="fa-solid fa-user-group block text-2xl"></i>
          </HrefOnlyLink>
        </section>
      </div>
      <div className="space-y-0.5">
        <p className="text-center">All rights reserved</p>
        <p className="text-center">
          <strong>@{_.upperFirst(app.name)} 2025</strong>
        </p>
      </div>
    </footer>
  );
}
