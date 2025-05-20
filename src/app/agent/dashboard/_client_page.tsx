"use client";
import app from "@/../package.json";
import Input from "@/app/_components/input";
import RichEditor from "@/app/_components/RichEditor";
import Spinner from "@/app/_components/spinner";
import Table from "@/app/_components/Table";
import { useAgentInfo, useBlogs } from "@/app/_modules/client";
import {
  addUpdateBlogData,
  deleteBlogData,
  updateContact,
  uploadFiles,
} from "@/app/_modules/query";
import { getFileExtension, stripHtml } from "@/app/_modules/utils";
import { ColumnDef } from "@tanstack/react-table";
import classNames from "classnames";
import { Timestamp } from "firebase/firestore";
import _ from "lodash";
import moment from "moment";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useForm } from "react-hook-form";

export default function ClientAgentPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const blogFormRef = useRef<HTMLFormElement>(null);

  const [editableBlog, setEditableBlog] = useState<BlogInterface | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [imageUploadProcess, setImageUploadProcess] = useState<boolean>(false);

  const { control, handleSubmit } = useForm();
  const {
    control: blogControl,
    handleSubmit: blogHandleSubmit,
    setValue: setBlogValue,
    watch: watchBlogValue,
  } = useForm();
  const { data, isFetching, refetch } = useAgentInfo();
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
  // Function to prompt for password
  const handleAuth = () => {
    const promptPassword = prompt("Enter Password:");
    if (promptPassword === app.password) {
      setAuthenticated(true);
      const expiryTime = new Date().getTime() + 30 * 60000; // Set expiry time to 30 minutes from now
      localStorage.setItem("authExpiry", expiryTime.toString());
    } else {
      alert("Incorrect password!");
      handleAuth();
    }
  };
  // Check for authentication expiry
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
            <span className="rounded-lg py-1 text-sm text-main-50 underline underline-offset-2">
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
  return (
    <div
      ref={containerRef}
      className={classNames("flex px-4 pt-12 pb-12 text-main-50 md:px-10", {
        "justify-center": !isFetching || authenticated,
        "justify-start": !isFetching && authenticated,
      })}
    >
      {(isFetching && <Spinner />) ||
        (!authenticated ? (
          <button onClick={handleAuth} className="btn">
            Authenticate
          </button>
        ) : (
          <div className="grid w-full grid-cols-1 gap-12 md:grid-cols-2 lg:px-5">
            <div className="space-y-3">
              <Link href={"/"}>
                <Image
                  src="/img/logo/logo_h_t.png"
                  alt="Nuviatream Logo"
                  width={512}
                  height={512}
                  className="mx-auto w-20"
                />
              </Link>
              <h2 className="text-center text-4xl font-bold !text-main-50">
                {_.upperFirst(app.name)} Contact Details
              </h2>
              {data && (
                <div className="bg-main-400/30 w-full max-w-full rounded-lg px-4 py-2 font-medium text-main-50 xl:max-w-xl">
                  <h2 className="text-lg font-extrabold text-main-50 underline decoration-dotted underline-offset-4">
                    Current Details
                  </h2>
                  <div className="my-3 space-y-3">
                    {data?.phone && (
                      <div className="flex flex-col items-start gap-x-6 break-all md:flex-row md:items-center">
                        <p className="whitespace-nowrap">Phone Number:</p>
                        <p className="font-bold">{data?.phone}</p>
                      </div>
                    )}
                    {data?.whatsapp_link && (
                      <div className="flex flex-col items-start gap-x-6 break-all md:flex-row md:items-center">
                        <p className="whitespace-nowrap">Whatsapp Link:</p>
                        <p className="font-bold">{data?.whatsapp_link}</p>
                      </div>
                    )}
                    {data?.whatsapp_channel_link && (
                      <div className="flex flex-col items-start gap-x-6 break-all md:flex-row md:items-center">
                        <p className="whitespace-nowrap">
                          Whatsapp Channel Link:
                        </p>
                        <p className="font-bold overflow-ellipsis whitespace-break-spaces">
                          {data?.whatsapp_channel_link}
                        </p>
                      </div>
                    )}
                    {data?.telegram_link && (
                      <div className="flex flex-col items-start gap-x-6 break-all md:flex-row md:items-center">
                        <p className="whitespace-nowrap">Telegram Link:</p>
                        <p className="font-bold">{data?.telegram_link}</p>
                      </div>
                    )}
                    {data?.tiktok_link && (
                      <div className="flex flex-col items-start gap-x-6 break-all md:flex-row md:items-center">
                        <p className="whitespace-nowrap">Tiktok Link:</p>
                        <p className="font-bold">{data?.tiktok_link}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <p className="my- font-medium">
                Use the form to update contact details throughout the app{" "}
              </p>
              <form
                onSubmit={handleSubmit(updateContact)}
                className="space-y-8"
              >
                <Input
                  control={control}
                  name="phone"
                  type="text"
                  label="Phone"
                  defaultValue={data?.phone}
                  placeholder={"Enter phone number "}
                />
                <Input
                  control={control}
                  name="whatsapp_link"
                  type="text"
                  label="Whatsapp Link"
                  defaultValue={data?.whatsapp_link}
                  placeholder={"Enter your whatsapp link here"}
                />
                <Input
                  control={control}
                  name="whatsapp_channel_link"
                  type="text"
                  label="Whatsapp Channel Link"
                  defaultValue={data?.whatsapp_channel_link}
                  placeholder={"Enter your whatsapp channel link here"}
                />
                <Input
                  control={control}
                  name="telegram_link"
                  type="text"
                  label="Telegram Link"
                  defaultValue={data?.telegram_link}
                  placeholder={"Enter your telegram link here"}
                />
                <Input
                  control={control}
                  name="tiktok_link"
                  type="text"
                  label="Tiktok Link"
                  defaultValue={data?.tiktok_link}
                  placeholder={"Enter your tiktok link here"}
                />
                <button type="submit" className="btn mx-auto">
                  Update
                </button>
              </form>
            </div>
            <div className="order-first space-y-3 font-bold text-main-50 md:order-last">
              <div className="flex flex-col-reverse items-end justify-between gap-6 md:flex-row md:items-start">
                <h2 className="text-3xl font-black">
                  {editableBlog != null
                    ? `Editing "${watchBlogValue("title")}"`
                    : "Add Blog"}
                </h2>
                {editableBlog != null && (
                  <button
                    className="btn border-2 !border-red-500 !bg-transparent whitespace-nowrap !text-main-50"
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
                      className="btn !inline-block !border-2 !border-red-500 !bg-transparent !text-main-500"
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
                      className="bg-main-400/15 border-zenos-500 flex h-44 cursor-pointer items-center justify-center rounded-lg border-2 p-2 select-none"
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
                            <p className="text-center text-sm font-bold text-main-50">
                              Drop the files here ...
                            </p>
                          ) : (
                            <div className="flex flex-col items-center justify-center gap-y-1.5">
                              <svg
                                className="h-[45px] w-[45px] text-main-50"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="m14.707 4.793-4-4a1 1 0 0 0-1.416 0l-4 4a1 1 0 1 0 1.416 1.414L9 3.914V12.5a1 1 0 0 0 2 0V3.914l2.293 2.293a1 1 0 0 0 1.414-1.414Z" />
                                <path d="M18 12h-5v.5a3 3 0 0 1-6 0V12H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2Zm-3 5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
                              </svg>
                              <p className="text-center text-sm font-bold text-main-50">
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
                              <span className="rounded bg-red-400 px-2 py-1 text-sm font-semibold text-main-50">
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
        ))}
    </div>
  );
}
