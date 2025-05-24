"use client";
import Image from "next/image";
import { Marquee } from "../_client_page";
import HrefOnlyLink from "../_components/HrefOnly";

export default function ClientDownloadPage() {
  return (
    <main className="main space-y-6">
      <Marquee />
      <div className="glass !bg-main-950 my-6 flex flex-col items-center justify-center space-y-5 rounded-3xl px-4 py-9 md:mx-auto md:my-0 md:h-[50vh]">
        <div className="space-y-2">
          <h1 className="text-center text-3xl font-bold md:text-6xl">
            Download our mobile app
          </h1>
          <p className="text-center text-base font-medium">
            Don't miss out! Download the Nuviastream App today and unlock
            exclusive features while earning rewards effortlessly.
          </p>
        </div>
        <div className="mt-1 flex flex-col items-center justify-center gap-x-4 gap-y-3 md:flex-row">
          <HrefOnlyLink target="_blank">
            <Image
              src="/img/google_play.png"
              alt="Download nuviastream app on google play store"
              className="mx-auto w-54 max-w-[80%] rounded-lg border border-white md:max-w-full"
              width={600}
              height={200}
            />
          </HrefOnlyLink>
          <HrefOnlyLink target="_blank">
            <Image
              src="/img/apple_store.png"
              alt="Download nuviastream app on apple store"
              className="mx-auto w-54 max-w-[80%] rounded-lg border border-white md:max-w-full"
              width={600}
              height={200}
            />
          </HrefOnlyLink>
        </div>
      </div>
    </main>
  );
}
