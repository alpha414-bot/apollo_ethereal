import app from "@/../package.json";
import { firestore } from "@/app/config";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  startAfter,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import _ from "lodash";
import { createSlug, key } from "./utils";

export const fetchBlogInfo = (
  listener: any,
  slug: string,
): Promise<BlogInterface> =>
  new Promise((resolve, reject) => {
    try {
      const BlogCollection = collection(firestore, "blogs");
      const keyBlogCollection = collection(
        doc(BlogCollection, key),
        "blogs",
      );
      const blogQuery = query(keyBlogCollection, where("slug", "==", slug));
      onSnapshot(
        blogQuery,
        (snap) => {
          resolve(
            listener(
              snap.docs.map((doc) => ({
                ...doc.data(),
                id: doc.id,
                _docRef: doc,
              }))[0],
            ),
          );
        },
        (error) => {
          console.error("Error fetching blog data:", error);
          reject(error);
        },
      );
    } catch (error) {
      console.error("Error in fetchBlogInfo:", error);
      reject({});
    }
  });

export const fetchAgentInfo = (listener: any): Promise<AgentInfoInterface> =>
  new Promise((resolve) => {
    const OverviewCollection = collection(firestore, "agent_contacts");
    const webCollection = doc(OverviewCollection, key);
    onSnapshot(webCollection, (snap) => {
      if (snap.exists()) {
        resolve(listener(snap.data() as AgentInfoInterface));
      } else {
        const defaultAgentInfo: AgentInfoInterface = {
          whatsapp_link: "",
          phone: "",
          telegram_link: "",
          tiktok_link: "",
          whatsapp_channel_link: "",
          email: "",
          gateway: "paystack",
          gatewayEnabled: false,
          publicKey: "",
          main_account: "",
          fee_account: ""
        };
        resolve(listener(defaultAgentInfo));
      }
    });
  });

export const fetchBlogData = <T>(
  listener: any,
  limitNumber?: number | null,
  offsetNumber?: number | object,
): Promise<T> =>
  new Promise(async (resolve, reject) => {
    try {
      const BlogCollection = collection(firestore, "blogs");
      const keyBlogCollection = collection(
        doc(BlogCollection, key),
        "blogs",
      );
      let blogQuery = query(keyBlogCollection, orderBy("updatedAt", "desc"));
      if (limitNumber != undefined && offsetNumber == undefined) {
        blogQuery = query(blogQuery, limit(limitNumber));
      } else if (typeof offsetNumber === "object") {
        blogQuery = query(
          blogQuery,
          startAfter(offsetNumber),
          limit(3), // default is 3, loading 3 post at once
        );
      } else if (offsetNumber != undefined) {
        const documentSnapshots = await getDocs(blogQuery);
        const lastVisible = documentSnapshots.docs[offsetNumber - 1];
        if (!lastVisible) {
          console.log("No document found at the specified offset");
          return;
        }
        blogQuery = query(
          blogQuery,
          startAfter(lastVisible),
          limit(4), // default should be 4
        );
      }
      onSnapshot(
        blogQuery,
        (snap) => {
          resolve(
            listener(
              snap.docs.map((doc) => ({
                ...doc.data(),
                id: doc.id,
                _docRef: doc,
              })),
            ),
          );
        },
        (error) => {
          console.error("Error fetching blog data:", error);
          reject(error);
        },
      );
    } catch (error) {
      console.error("Error in fetchBlogData:", error);
      reject({});
    }
  });

export const addUpdateBlogData = async (data: any, id?: string) => {
  const BlogCollection = collection(firestore, "blogs");
  const keyBlogCollection = collection(doc(BlogCollection, key), "blogs");
  const slug = createSlug(data.title);
  if (!!id) {
    // id is attached, so we are updating blog post
    const docUpdating = doc(keyBlogCollection, id);
    const sanitizedData = _.omitBy(data, _.isUndefined);
    return updateDoc(docUpdating, {
      ...sanitizedData,
      ...{
        slug,
        updatedAt: Timestamp.now(),
      },
    })
      .then(() => {
        window.alert("Blog has been updated successfully");
      })
      .catch((error) => {
        window.alert(`Error adding blog: ${error}`);
      });
  }

  return addDoc(keyBlogCollection, {
    ...data,
    slug,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  })
    .then(() => {
      window.alert("Blog added successfully");
    })
    .catch((error) => {
      window.alert(`Error adding blog: ${error}`);
    });
};

export const updateContact = (data?: any) => {
  const OverviewCollection = collection(firestore, "agent_contacts");
  setDoc(doc(OverviewCollection, key), {
    ..._.omitBy(data, _.isUndefined),
    ...{
      updatedAt: Timestamp.now(),
    },
  })
    .then(() => {
      alert("Contact updated successfully");
    })
    .catch((error) => {
      alert(`Error submitting form: ${error}`);
    });
};

export const deleteBlogData = (id: string) => {
  // delete blog data and remember to delete media along
  const BlogCollection = collection(firestore, "blogs");
  const keyBlogCollection = collection(doc(BlogCollection, key), "blogs");
  const docRef = doc(keyBlogCollection, id);
  deleteDoc(docRef)
    .then(() => {
      window.alert("Blog deleted successfully");
    })
    .catch((error) => {
      window.alert(`Error deleting blog: ${error}`);
    });
};

export const uploadFiles = (files: File[]) =>
  new Promise((resolve, reject) => {
    try {
      const file = files[0];
      const formdata = new FormData();
      formdata.append("file", file);
      formdata.append("random_filename", "True");
      fetch(app.backend_upload_media, {
        method: "POST",
        body: formdata,
        redirect: "follow",
      }).then(async (snap) => {
        const snapshot = await snap.json();
        const slug = createSlug(snapshot?.name);
        const mediaCollection = collection(firestore, "media");
        const keyBlogCollection = collection(
          doc(mediaCollection, key),
          "media",
        );
        const docRef = doc(keyBlogCollection, slug);
        setDoc(docRef, {
          slug: slug,
          reuploadAttempt: 1,
          createdAt: Timestamp.now(),
          media: JSON.parse(JSON.stringify({ ...snapshot })),
          updatedAt: Timestamp.now(),
        })
          .then(() => {
            resolve(snapshot);
          })
          .catch((err) => {
            reject(err);
          });
      });
    } catch (error) {
      reject(error);
    }
  });
