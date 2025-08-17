"use client";
import app from "@/../package.json";
import Input from "@/app/_components/input";
import RichEditor from "@/app/_components/RichEditor";
import Spinner from "@/app/_components/spinner";
import Table from "@/app/_components/Table";
import { useAgentInfo, useBlogs, } from "@/app/_modules/client";
import {
  addUpdateBlogData,
  deleteBlogData,
  uploadFiles
} from "@/app/_modules/query";
import { clean, getFileExtension, key, password, stripHtml } from "@/app/_modules/utils";
import { firestore } from "@/app/config";
import { ColumnDef } from "@tanstack/react-table";
import classNames from "classnames";
import { collection, doc, setDoc, Timestamp } from "firebase/firestore";
import _ from "lodash";
import moment from "moment";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useForm } from "react-hook-form";

export default function ClientAgentDashboardPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const blogFormRef = useRef<HTMLFormElement>(null);

  const { developerMode } =
    typeof window !== "undefined"
      ? Object.fromEntries(new URLSearchParams(window.location.search))
      : {};
  const { data: agentInfo, isFetching: isFetchingAgentInfo } = useAgentInfo();
  const { control, register, handleSubmit, watch } = useForm();
  const [authenticated, setAuthenticated] = useState(false);
  const [selectedNav, setSelectedNav] = useState<
    "social" | "payment" | "blog"
  >("social");

  const [editableBlog, setEditableBlog] = useState<BlogInterface | null>(null);
  const [imageUploadProcess, setImageUploadProcess] = useState<boolean>(false);
  const {
    control: blogControl,
    handleSubmit: blogHandleSubmit,
    setValue: setBlogValue,
    watch: watchBlogValue,
  } = useForm();
  const { data: blogData, isFetching: blogIsFetching } = useBlogs();

  const onDrop = useCallback(async (acceptedFiles?: any) => {
    // Do something with the files
    if (acceptedFiles.length > 0) {
      // acceptedFiles has files in it and it is not empty
      setImageUploadProcess(true);
      uploadFiles(acceptedFiles)
        .then((data) => {
          setImageUploadProcess(false);
          setBlogValue("images", data);
        })
        .catch((err) => {
          console.log("error is", err);
        });
    }
    return acceptedFiles;
  }, []);

  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      // onDrop: (files) => console.log(files),
      onDrop,
      maxFiles: 1,
      getFilesFromEvent: (event: any) =>
        new Promise((resolve, reject) => {
          const files = [];
          const fileList = event.dataTransfer
            ? event.dataTransfer.files
            : event.target.files;
          if (fileList.length > 0) {
            for (let i = 0; i < fileList.length; i++) {
              const file = fileList.item(i);

              Object.defineProperty(file, "myProp", {
                value: true,
              });

              files.push(file);
            }
            return resolve(files);
          }
          return reject([]);
        }),
      validator: (file) => {
        // check the file extension is among the media accepted type\
        const FILE_EXTENSION = getFileExtension(file.name);
        const extensions: any = [
          ".avif",
          ".bmp",
          ".gif",
          ".ico",
          ".jpeg",
          ".jpg",
          ".png",
          ".svg",
          ".webp",
        ];

        if (!_.includes(_.flatMap(extensions), "." + FILE_EXTENSION)) {
          return {
            code: "file-is-not-valid",
            message:
              "File is not among the valid accepted media types, which are " +
              _.join(_.flatMap(extensions), ", "),
          };
        }
        return null;
      },
      onError: (err) => {
        console.log("Error", err);
        if (err.name || err.message) {
          window.alert("File Upload error");
        }
      },
    });

  const gatewayEnabled = watch("gatewayEnabled") == undefined ? agentInfo?.gatewayEnabled : watch("gatewayEnabled");

  useEffect(() => {
    const authExpiry = localStorage.getItem("authExpiry");
    if (
      !authExpiry ||
      (authExpiry && new Date().getTime() > parseInt(authExpiry))
    ) {
      setAuthenticated(false);
      alert("Authentication expired. Please authenticate again.");
    } else {
      setAuthenticated(true);
      console.log("authentication valid");
    }
  }, []);
  const handleAgentSubmit = (payload?: any) => {
    const data = {
      ...clean<AgentInfoInterface>(agentInfo),
      ...payload,
    };
    const OverviewCollection = collection(firestore, "agent_contacts");
    setDoc(doc(OverviewCollection, key), {
      ...clean(data),
      ...{
        updatedAt: Timestamp.now(),
      },
    })
      .then(() => {
        alert("Settings updated successfully");
      })
      .catch((error) => {
        alert(`Error submitting form: ${error}`);
      });
  };

  // handle blog submission
  const saveBlogData = async (formData: any) => {
    return addUpdateBlogData(
      formData,
      editableBlog != null ? editableBlog.id : "",
    ).finally(() => {
      resetBlogForm();
      window.location.reload();
    });
  };

  const resetBlogForm = () => {
    blogFormRef.current?.reset();
    setEditableBlog(null);
    setBlogValue("images", null);
    setBlogValue("title", "");
    setBlogValue("keywords", "");
    setBlogValue("content", "");
  };

  // Table Columns
  const columns = useMemo<ColumnDef<BlogInterface>[]>(
    () => [
      {
        accessorKey: "title",
        header: "Title",
        cell: (info) => (
          <span className="font-bold">{info.getValue() as string}</span>
        ),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "content",
        header: "Content",
        cell: (info) =>
          !!info.getValue() && (
            <span>
              {_.truncate(stripHtml(info.getValue() as string), {
                length: 80,
                omission: " ...",
              })}
            </span>
          ),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "keywords",
        header: "Keywords",
        cell: (info) =>
          !!info.getValue() && (
            <span className="text-main-500 rounded-lg py-1 text-sm underline underline-offset-2">
              {_.truncate(info.getValue() as string, {
                length: 75,
                omission: " ...",
              })}
            </span>
          ),
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "updatedAt",
        header: "Last Modified",
        cell: (info) =>
          info.getValue() && (
            <span>
              {moment((info.getValue() as Timestamp).seconds * 1000).format(
                "MMM DD, YYYY hh:mma",
              )}
            </span>
          ),
        footer: (props) => props.column.id,
      },
      {
        header: "Action",
        accessorFn: (row) => row,
        cell: (info) => {
          return (
            <div className="flex gap-3">
              <button
                className="btn"
                type="button"
                onClick={() => {
                  resetBlogForm();
                  window.scroll(0, 0)
                  containerRef.current?.scrollIntoView({
                    behavior: "smooth",
                  });
                  setEditableBlog(info.getValue() as BlogInterface);
                  setBlogValue(
                    "images",
                    (info.getValue() as any).images as string,
                  );
                  setBlogValue(
                    "title",
                    (info.getValue() as any).title as string,
                  );
                  setBlogValue(
                    "keywords",
                    (info.getValue() as any).keywords as string,
                  );
                  setBlogValue(
                    "content",
                    (info.getValue() as any).content as string,
                  );
                }}
              >
                <i className="fa-solid fa-pen"></i>
              </button>
              <button
                type="button"
                className="btn !bg-red-500"
                onClick={() => {
                  if (
                    window.confirm("Are you sure you want to delete this blog?")
                  ) {
                    deleteBlogData((info.getValue() as any).id as string);
                  }
                }}
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          );
        },
        footer: (props) => props.column.id,
        enableSorting: false,
      },
    ],
    [],
  );

  if (isFetchingAgentInfo)
    return <Spinner noLogo text="Loading..." fullscreen />;
  if (!authenticated)
    return (
      <div className="flex flex-col min-h-screen items-center justify-center">
        <button type="button" className="bg-main-600 text-white rounded py-1 px-4" onClick={() => {
          const promptPassword = prompt("Enter Password:");
          if (promptPassword === password) {
            setAuthenticated(true);
            const expiryTime = new Date().getTime() + 30 * 60000; // Set expiry time to 30 minutes from now
            localStorage.setItem("authExpiry", expiryTime.toString());
          } else {
            alert("Incorrect password!");
          }
        }}>
          Authenticate
        </button>
      </div >
    );
  return (
    <div className="min-h-screen">
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="bg-white lg:w-64 lg:h-screen lg:fixed shadow-md">
          <div className="p-6 h-full flex flex-col">
            <Link href={"/"} className="mb-8">
              <h1 className="text-2xl font-bold text-main-700">Agent Dashboard</h1>
              <p className="text-slate-500 text-sm mt-1">Manage settings</p>
            </Link>

            <nav className="flex flex-col gap-2 flex-1">
              <button
                className={`px-4 py-3 rounded-lg text-left transition-colors flex items-center ${selectedNav === "social"
                  ? "bg-main-600 text-white"
                  : "text-slate-700 hover:bg-main-50"
                  }`}
                onClick={() => setSelectedNav("social")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contacts
              </button>
              <button
                className={`px-4 py-3 rounded-lg text-left transition-colors flex items-center ${selectedNav === "payment"
                  ? "bg-main-600 text-white"
                  : "text-slate-700 hover:bg-main-50"
                  }`}
                onClick={() => setSelectedNav("payment")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                Payment Gateway
              </button>
              <button
                className={`px-4 py-3 rounded-lg text-left transition-colors flex items-center ${selectedNav === "blog"
                  ? "bg-main-600 text-white"
                  : "text-slate-700 hover:bg-main-50"
                  }`}
                onClick={() => setSelectedNav("blog")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h10M4 18h7" />
                </svg>
                Manage Blogs
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:ml-64 flex-1 p-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-slate-200">
                  {selectedNav === "blog"
                    ? "Manage Blogs"
                    : selectedNav === "social"
                      ? "Contact Settings"
                      : "Payment Gateway"}
                </h2>
                <p className="text-slate-500">
                  {selectedNav === "blog"
                    ? `Create, Update & Delete Blogs`
                    : selectedNav === "social"
                      ? "Manage your contact information"
                      : "Configure payment gateway settings"}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 px-4 py-2 flex items-center">
                  <span className="text-sm text-slate-500 mr-2">Status:</span>
                  <span className="text-sm font-medium text-green-600">Online</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            {
              selectedNav == "social" && (
                <section className={classNames("bg-white rounded-xl shadow-sm border border-slate-200")}>
                  <div className="p-6 border-b border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-800">
                      Contact Information
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Update your contact details for users to reach you
                    </p>
                  </div>

                  <div className="p-6">
                    <form
                      className="grid gap-6 max-w-xl"
                      onSubmit={handleSubmit(handleAgentSubmit)}
                    >
                      <Input
                        control={control}
                        type="tel"
                        name="phone"
                        label="Phone"
                        placeholder="Enter phone number"
                        defaultValue={agentInfo?.phone}
                        rules={{
                          required: {
                            value: true,
                            message: "Phone number is required",
                          },
                          pattern: {
                            value: /^234\d{10}$/,
                            message:
                              "Phone must start with 234 and be followed by 10 digits",
                          },
                        }}
                      />
                      <Input
                        control={control}
                        type="tel"
                        name="email"
                        label="Email"
                        placeholder="Enter email address"
                        defaultValue={agentInfo?.email}
                        rules={{
                          required: { value: true, message: "Email is required" },
                          pattern: {
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                            message:
                              "Email must be a valid format (e.g., user@example.com)",
                          },
                        }}
                      />
                      <Input
                        control={control}
                        name="whatsapp_link"
                        label="WhatsApp URL"
                        placeholder="Enter WhatsApp URL"
                        defaultValue={agentInfo?.whatsapp_link}
                        rules={{
                          required: {
                            value: true,
                            message: "WhatsApp URL is required",
                          },
                          pattern: {
                            // value: /^https:\/\/wa\.me\/[a-zA-Z0-9_]{5,32}.*$/i,
                            value: /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/i,
                            message:
                              "WhatsApp URL must be a valid URL (e.g., https://wa.me/234XXXXXXXXXX)",
                          },
                        }}
                      />
                      <Input
                        control={control}
                        name="telegram_link"
                        label="Telegram URL"
                        placeholder="Enter Telegram URL"
                        defaultValue={agentInfo?.telegram_link}
                        rules={{
                          pattern: {
                            value: /^https:\/\/t\.me\/[a-zA-Z0-9_]{5,32}$/,
                            message:
                              "Telegram URL must be a valid t.me link (e.g., https://t.me/username)",
                          },
                        }}
                      />
                      <div>
                        <button
                          className="px-6 py-2 bg-main-600 text-white font-medium rounded-lg hover:bg-main-700 transition-colors"
                          type="submit"
                        >
                          Save Contact Information
                        </button>
                      </div>
                    </form>
                  </div>
                </section>
              )
            }

            {/* Payment Gateway */}
            {
              selectedNav == "payment" && (
                <section className={classNames("bg-white rounded-xl shadow-sm border border-slate-200")}>
                  <div className="p-6 border-b border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-800">
                      Payment Gateway Configuration
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Set up your payment gateway to receive payments
                    </p>
                  </div>

                  <div className="p-6">
                    <form
                      className="grid gap-6 max-w-xl"
                      onSubmit={handleSubmit(handleAgentSubmit)}
                    >
                      <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                        <label className="flex items-center gap-3">
                          <input
                            {...register("gatewayEnabled")}
                            type="checkbox"
                            className="h-5 w-5 rounded accent-main-600 border-slate-300 text-main-600 focus:ring-main-500"
                            defaultChecked={agentInfo?.gatewayEnabled}
                          />
                          <span className="text-slate-800 font-medium">Enable Payment Gateway</span>
                        </label>
                        <p className="text-xs text-slate-500 mt-2 ml-8">
                          When enabled, users will be able to make payments through your configured gateway
                        </p>
                      </div>

                      <div>
                        <label className="text-slate-800 mb-1 block text-sm font-medium">
                          Select Gateway
                        </label>
                        <select
                          className={classNames(
                            "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-700 shadow-sm transition focus:border-main-500 focus:ring-2 focus:ring-main-500 focus:ring-opacity-20 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed",
                          )}
                          {...register("gateway", {
                            required: {
                              value: gatewayEnabled,
                              message: "Select gateway to enable payment gateway",
                            },
                          })}
                          disabled={!gatewayEnabled}
                          defaultValue={agentInfo?.gateway || "paystack"}
                          title={
                            gatewayEnabled
                              ? "Select payment gateway"
                              : "Payment gateway is disabled"
                          }
                        >
                          <option value="paystack">Paystack</option>
                          <option value="flutterwave">Flutterwave</option>
                          <option value="monnify">Monnify</option>
                        </select>
                      </div>

                      <Input
                        disabled={!gatewayEnabled}
                        control={control}
                        name="publicKey"
                        label="Public Key"
                        rules={{
                          required: {
                            value: gatewayEnabled,
                            message: "Public key is required",
                          },
                        }}
                        defaultValue={agentInfo?.publicKey}
                        placeholder="Public Key"
                      />
                      <Input
                        disabled={!gatewayEnabled}
                        control={control}
                        name="main_account"
                        label="Main Subaccount ID"
                        defaultValue={agentInfo?.main_account}
                        placeholder="Main Subaccount ID"
                      />
                      {developerMode?.toLowerCase() == "alpha" && (
                        <div className="flex items-center gap-4">
                          <Input
                            disabled={!gatewayEnabled}
                            control={control}
                            name="fee_account"
                            label="Fee Subaccount ID"
                            rules={{
                              required: {
                                value: gatewayEnabled,
                                message: "Fee Subaccount ID is required",
                              },
                            }}
                            defaultValue={agentInfo?.fee_account}
                            placeholder="Fee Subaccount ID"
                          />
                          <Input
                            disabled={!gatewayEnabled}
                            type="number"
                            control={control}
                            name="applicableFee"
                            label="Applicable Fee"
                            rules={{
                              required: {
                                value: gatewayEnabled,
                                message: "Applicable Fee is required",
                              },
                            }}
                            defaultValue={agentInfo?.applicableFee || 50}
                            placeholder="Applicable Fee"
                          />
                        </div>
                      )}

                      <div>
                        <button
                          className="px-6 py-2 bg-main-600 text-white font-medium rounded-lg hover:bg-main-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
                          type="submit"
                        >
                          Save Gateway Settings
                        </button>
                      </div>
                    </form>
                  </div>
                </section>
              )
            }

            {/* Blog Management */}
            {
              selectedNav == "blog" && (
                <section className={classNames("bg-white/90 rounded-xl shadow-sm border border-slate-200 overflow-hidden")}>
                  <div className="p-6 border-b border-slate-200">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-slate-800">
                        Blogs
                      </h3>
                      <div className="text-sm text-main-600 font-medium">
                        View your blog posts
                      </div>
                    </div>
                  </div>

                  <div className="max-w-4xl w-full mx p-6">
                    <div className="text-main-600 order-first space-y-3 font-bold md:order-last">
                      <div className="flex flex-col-reverse items-end justify-between gap-6 md:flex-row md:items-start">
                        <h2 className="text-3xl font-black">
                          {editableBlog != null
                            ? `Editing "${watchBlogValue("title")}"`
                            : "Add Blog"}
                        </h2>
                        {editableBlog != null && (
                          <button
                            className="btn !text-main-5000 border-2 !border-red-500 !bg-transparent whitespace-nowrap"
                            onClick={() => {
                              resetBlogForm();
                            }}
                          >
                            <span>Cancel Edit</span>
                          </button>
                        )}
                      </div>
                      <form
                        className="mt-5 w-full space-y-5"
                        onSubmit={blogHandleSubmit(saveBlogData)}
                        ref={blogFormRef}
                      >
                        {(watchBlogValue("images") && (
                          <div className="inline-flex w-full flex-col items-end gap-6 md:w-auto">
                            <button
                              type="button"
                              className="btn !text-main-5000 !inline-block !bg-transparent"
                              onClick={() => {
                                setBlogValue("images", null);
                              }}
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                            <div className="w-full">
                              <Image
                                src={`${app.backend_media_url}/${_.find((watchBlogValue("images") as MediaMetaDataInterface)?.srcset, (e) => Number(e?.width) == 280)?.path?.replace("assets/", "")}`}
                                alt="uploaded image"
                                className="w-full md:w-auto"
                                width={2000}
                                height={1150}
                              />
                            </div>
                          </div>
                        )) || (
                            <div>
                              <div
                                {...(!imageUploadProcess ? getRootProps() : {})}
                                className="bg-main-400/15 border-main-500 flex h-44 cursor-pointer items-center justify-center rounded-lg border-2 p-2 select-none"
                              >
                                <input {...getInputProps()} />
                                {(imageUploadProcess && (
                                  <div className="flex flex-col">
                                    <Spinner />
                                    <span className="text-sm">Uploading...</span>
                                  </div>
                                )) || (
                                    <>
                                      {isDragActive ? (
                                        <p className="text-main-500 text-center text-sm font-bold">
                                          Drop the files here ...
                                        </p>
                                      ) : (
                                        <div className="flex flex-col items-center justify-center gap-y-1.5">
                                          <svg
                                            className="text-main-500 h-[45px] w-[45px]"
                                            aria-hidden="true"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                          >
                                            <path d="m14.707 4.793-4-4a1 1 0 0 0-1.416 0l-4 4a1 1 0 1 0 1.416 1.414L9 3.914V12.5a1 1 0 0 0 2 0V3.914l2.293 2.293a1 1 0 0 0 1.414-1.414Z" />
                                            <path d="M18 12h-5v.5a3 3 0 0 1-6 0V12H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2Zm-3 5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
                                          </svg>
                                          <p className="text-main-500 text-center text-sm font-bold">
                                            Drag & drop images here.
                                          </p>
                                        </div>
                                      )}
                                    </>
                                  )}
                              </div>
                              <ul className="space-y-2">
                                {fileRejections.map(
                                  (item: { file: any; errors: any }, index) => {
                                    return (
                                      <li key={index} className="">
                                        {JSON.stringify(item)}
                                        <span className="text-main-500 rounded bg-red-400 px-2 py-1 text-sm font-semibold">
                                          {item?.file?.path}
                                        </span>
                                        <ul className="mt-1 ml-5 space-y-1">
                                          {item.errors?.map((item: any, index: any) => (
                                            <li
                                              key={index}
                                              className="text-sm break-words"
                                            >
                                              {item.message}
                                            </li>
                                          ))}
                                        </ul>
                                      </li>
                                    );
                                  },
                                )}
                              </ul>
                            </div>
                          )}
                        <Input
                          control={blogControl}
                          name="title"
                          type="text"
                          label="Title"
                          placeholder={"Enter Blog title"}
                          className="w-full"
                          required
                          maxLength={90}
                          defaultValue={editableBlog?.title}
                        />
                        <RichEditor
                          serialize="html"
                          name="content"
                          control={blogControl}
                          defaultValue={editableBlog?.content}
                        />
                        <Input
                          control={blogControl}
                          name="keywords"
                          type="text"
                          label="Keywords"
                          placeholder={"Enter Blog keywords (Separated by commas)"}
                          className="w-full"
                          required
                          defaultValue={editableBlog?.keywords}
                        />
                        <button type="submit" className="btn mx-auto mt-4">
                          {editableBlog != null ? "Update" : "Save"}
                        </button>
                      </form>
                      <h2 className="text-3xl font-black">Blogs</h2>
                      {(!blogIsFetching && blogData != undefined && (
                        <Table
                          columns={columns}
                          data={blogData as BlogInterface[]}
                          // data={[]}
                          noDataText="No blogs available"
                        />
                      )) || <Spinner />}
                    </div>
                  </div>
                </section>
              )
            }
          </div>
        </main>
      </div>
    </div>
  );
}
