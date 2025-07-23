"use client";

import app from "@/../package.json";
import classNames from "classnames";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import Input from "../_components/input";
import { useAgentInfo } from "../_modules/client";

interface PaystackReference {
  reference: string;
  // ... add other fields if needed
}

const PaystackConsumer = dynamic(
  () => import("react-paystack").then((mod) => mod.PaystackConsumer),
  { ssr: false }
);

export default function ClientRegisterPage() {
  const [formState, setFormState] = useState<number>(0);
  const [packageType, setPackageType] = useState<number | null>(null);
  const { control, watch } = useForm();
  const { data } = useAgentInfo();
  const handleSuccess = useCallback(
    (ref: PaystackReference) => {
      const email = watch("email");
      const text = `Hello Manager, I have successfully made payment for *Ethereal ${packageType == 0 ? "Standard (NGN9,000)" : "Extra (NGN14,000)"
        } plan*. Here is my reference invoice number: ${ref?.reference
        } and my email is ${email}.`;

      if (typeof window !== "undefined") {
        window.open(`https://wa.me/${data?.phone}?text=${text}`, "_parent");
      }
    },
    [watch, data?.phone, packageType]
  );

  // you can call this function anything
  const onClose = () => {
    // implementation for  whatever you want to do when the Paystack dialog closed.
    console.log("closed");
  };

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
              className="mx-auto hidden w-32"
              width={512}
              height={512}
            />
          </Link>
          <h2 className="mt-2 text-center text-3xl font-extrabold">
            Create An Account
          </h2>
        </div>
        {formState == 0 && (
          <div className="space-y-4 py-5 md:space-y-8">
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
              id="email"
              name="email"
              placeholder="Enter Email Address"
              label="Email"
            />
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
            <div className="space-y-3">
              <label
                className="block font-medium underline decoration-dotted underline-offset-2"
                htmlFor="select_package"
              >
                To Get Coupon Code, Select one of the plans below
              </label>
              <div className="mt-3 grid grid-rows-2 gap-4 md:gap-12">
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
                ].map((item, i) => {
                  const mainSubaccount = 'ACCT_p1ton9autzu4eve' // agent subaccount
                  const fee = 100 * 100
                  const amountWithoutFee = item.price * 100;
                  const amount = amountWithoutFee + fee;
                  return (
                    <PaystackConsumer
                      key={i}
                      email={watch("email") || "user@gmail.com"}
                      amount={amount}
                      publicKey="pk_live_1b68d529a32ca1f1a806d89c74c1e29dc24e1654"
                      split={{
                        "type": "flat",
                        "bearer_type": "subaccount",
                        "bearer_subaccount": mainSubaccount,
                        "subaccounts": [
                          // Main Owner Account
                          {
                            "subaccount": mainSubaccount,
                            "share": amountWithoutFee
                          },
                          // Transaction Fee Account
                          {
                            "subaccount": "ACCT_vzl8oayprs419gk",
                            "share": fee,
                          }
                        ]
                      }}
                      metadata={{
                        custom_fields: [
                          {
                            display_name: "First Name",
                            variable_name: "first_name",
                            value: watch("first_name"),
                          },
                          {
                            display_name: "Last Name",
                            variable_name: "last_name",
                            value: watch("last_name"),
                          },
                          {
                            display_name: "App",
                            variable_name: "app",
                            value: "etherealregistration.com.ng",
                          },
                        ],
                      }}
                      onSuccess={handleSuccess as any}
                    >
                      {({ initializePayment }: any) => (
                        <button
                          type="button"
                          onClick={() => {
                            const email = watch("email");
                            setPackageType(i);
                            if (app.isPaystackEnabled) {
                              // Paystack integration is enabled, run validation
                              if (!email) {
                                if (typeof window !== "undefined") {
                                  window.alert("Email cannot be empty!!");
                                }
                                return;
                              }
                              const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                              if (!emailRegex.test(email)) {
                                if (typeof window !== "undefined") {
                                  window.alert("Email is not valid for use!");
                                }
                                return;
                              }
                              return initializePayment(handleSuccess, onClose);
                            } else {
                              // No integration, just open agent whatsApp link
                              return window.open(data?.whatsapp_link, "_blank");
                            }
                          }}
                        >
                          <div
                            className={classNames(
                              "group relative grid cursor-pointer grid-cols-3 items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gray-900",
                              {
                                "border-main-500 border-2": packageType == i,
                              }
                            )}
                          >
                            <Image
                              alt={`Ethereal ${item.title} subscription plan`}
                              src={item.img}
                              className="max-h-52 object-contain md:max-h-64"
                              width={2048}
                              height={2560}
                            />
                            <div className="inset-0 col-span-2 flex flex-col items-center justify-center gap-2 bg-gray-900/75 text-center transition-all duration-500 ease-out">
                              <p className="text-base font-semibold">
                                Name:{" "}
                                <span className="underline decoration-dotted underline-offset-2">
                                  {item.title}{" "}
                                </span>
                              </p>
                              <div className="space-y-1">
                                <p className="text-base font-bold tracking-wide">
                                  Price:{" "}
                                  <span className="underline decoration-dotted underline-offset-2">
                                    ₦{item.price}
                                  </span>
                                </p>
                                <p className="text-xs font-medium tracking-widest line-through">
                                  ₦{item.price + 5000}
                                </p>
                              </div>
                            </div>
                          </div>
                        </button>
                      )}
                    </PaystackConsumer>
                  )
                })}
              </div>
            </div>
            <div className="itemse-center flex justify-center">
              <span className="text-center">
                If You Need more Explanation on Ethereal, or You have Any Issue
                with Making Payment, Click{" "}
                <Link
                  href={data?.whatsapp_link || "#"}
                  className="text-center underline decoration-dotted underline-offset-2"
                >
                  Here To Contact Our Support Team
                </Link>
              </span>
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
