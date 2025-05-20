"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import HrefOnlyLink from "../_components/HrefOnly";
import Input from "../_components/input";
import { useAgentInfo } from "../_modules/client";

export default function ClientRegisterPage() {
  const [formState, setFormState] = useState<number>(0);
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
        className="mx-auto flex w-full flex-col items-stretch justify-center py-0 md:w-2/4 md:py-12"
      >
        <div className="space-y-5">
          <Link href={"/"}>
            <Image
              src="/img/logo/logo_t.png"
              alt=""
              className="mx-auto w-32"
              width={512}
              height={512}
            />
          </Link>
          <h2 className="mt-2 text-center text-3xl font-extrabold">
            Create An Account
          </h2>
        </div>
        {formState == 0 && (
          <div className="space-y-8 py-5">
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
          <div className="space-y-8 py-5">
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
