"use client";

import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import HrefOnlyLink from "../_components/HrefOnly";
import Input from "../_components/input";
import { useAgentInfo } from "../_modules/client";

export default function ClientRegisterPage() {
  const [formState, setFormState] = useState<number>(0);
  const [packageType, setPackageType] = useState<number | null>(null);
  const { control } = useForm();
  const { data } = useAgentInfo();
  return (
    <div className="main">
      <form
        onSubmit={(e) => {
          // record conversion tracking for ads in here
          e.preventDefault();
          gtag_report_conversion(data?.whatsapp_link);
        }}
        className="mx-auto flex w-full flex-col items-stretch justify-center md:w-2/4"
      >
        <div className="space-y-5">
          <Link href={"/"}>
            <Image
              src="/img/logo/logo_t.png"
              alt=""
              className="hidden mx-auto w-32"
              width={512}
              height={512}
            />
          </Link>
          <h2 className="mt-2 text-center text-3xl font-extrabold">
            Create An Account
          </h2>
        </div>
        {formState == 0 && (
          <div className="space-y-4 md:space-y-8 py-5">
            <Input
              control={control}
              id="first_name"
              name="first_name"
              placeholder="Enter First Name"
              label="First Name"
            />
            <Input
              control={control}
              id="last_name"
              name="last_name"
              placeholder="Enter Last Name"
              label="Last Name"
            />
            <Input
              control={control}
              id="username"
              name="username"
              placeholder="Enter Username"
              label="Username"
            />
            <Input
              control={control}
              id="phone_number"
              name="phone_number"
              placeholder="Enter Phone Number"
              label="Phone Number"
            />
            <button
              type="button"
              onClick={() => setFormState(1)}
              className="btn w-full !py-2"
            >
              Continue
            </button>
          </div>
        )}
        {formState == 1 && (
          <div className="space-y-4 py-5">
            <Input
              control={control}
              id="password"
              name="password"
              placeholder="Enter Password"
              label="Password"
            />
            <Input
              control={control}
              id="coupon_code"
              name="coupon_code"
              placeholder="Enter Coupon Code"
              label="Coupon Code"
            />
            <p className="text-center">
              Don't have a code?{" "}
              <HrefOnlyLink target="_blank" className="text-main-500">
                Get code here
              </HrefOnlyLink>
            </p>
            <div className="space-y-3">
              <label htmlFor="select_package" className="block font-medium">
                Select Package
              </label>
              <div className="mt-3 grid grid-cols-2 gap-4 md:gap-12">
                {[
                  {
                    img: "/img/ethereal_standard.jpg",
                    title: "Standard",
                    price: 9000,
                  },
                  {
                    img: "/img/ethereal_extra.jpg",
                    title: "Extra",
                    price: 14000,
                  },
                ].map((item, i) => (
                  <div
                    className={classNames(
                      "group relative flex cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gray-900",
                      {
                        "border-main-500 border-4 md:border-2": packageType == i,
                      },
                    )}
                    key={i}
                    onClick={() => setPackageType(i)}
                  >
                    <Image
                      alt={`Ethereal ${item.title} subscription plan`}
                      src={item.img}
                      className="max-h-52 object-contain md:max-h-64"
                      width={2048}
                      height={2560}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gray-900/75 text-center transition-all duration-500 ease-out group-hover:opacity-0">
                      <p className="text-lg font-semibold underline decoration-dotted underline-offset-2">
                        {item.title}
                      </p>
                      <div className="space-y-1">
                        <p className="text-lg font-bold tracking-wide">
                          ₦{item.price}
                        </p>
                        <p className="text-xs font-medium tracking-widest line-through">
                          ₦{item.price + 5000}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-x-2">
              <input
                name="terms-and-condition"
                type="checkbox"
                id="terms-and-condition"
                className="checked:!bg-main-500 !inline !max-h-0.5 !max-w-0.5 cursor-pointer !appearance-none rounded-sm border-2"
              />
              <label htmlFor="terms-and-condition">
                Accept terms and conditions
              </label>
            </div>
            <div className="flex items-center justify-between gap-x-5">
              <button
                type="button"
                onClick={() => setFormState(0)}
                className="btn w-full !bg-gray-600 !py-2 !text-white"
              >
                Previous
              </button>
              <button type="submit" className="btn w-full !py-2">
                Submit
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
