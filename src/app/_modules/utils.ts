import app from "@/../package.json";
import { AuthError } from "firebase/auth";
import { Timestamp } from "firebase/firestore";
import _ from "lodash";
import { v5 as uuidv5 } from "uuid";


export const baseUrl = new URL(app.BASE_URL)
export const backendUploadUrl = new URL(app.backend_upload_media)
export const backendMediaUrl = new URL(app.backend_media_url)
export const appName = app.name;
export const splitKey = ((app.key || "emerald_typify").split("_")[0].trim()); // Extract the first part of the key as the split key
export const password = app?.password || `$agent`; // Extract the first part of the key as the split key
export const key = app.key
export const NAMESPACE = "6ba7b810-9dad-11d1-80b4-00c04fd430c8"; // UUIDv1 namespace for tapify
export const generateUid = (value: string) => uuidv5(`${value}:${key}`, NAMESPACE)
export const crossCheckUid = (value: string, output?: string) => generateUid(value).toLowerCase() === output?.toLowerCase();

export const urlPath = (link?: string, base?: string | URL) => {
  return new URL(link || "", base || baseUrl).toString();
}

export const fm = (date?: Timestamp) => {
  /**
   * This function formats a Firestore Timestamp into a JavaScript Date object.
   * @param {Timestamp} date - The Firestore Timestamp to format.
   * @returns {Date} A JavaScript Date object representing the timestamp.
   * @example
   * const timestamp = new Timestamp(1633072800, 0);
   * const date = fm(timestamp);
   * console.log(date); // Output: Date object representing the timestamp
   * @description This function is used to convert Firestore Timestamps into JavaScript Date objects
   * for easier manipulation and formatting in the application.
   * It handles the conversion of the seconds part of the timestamp to milliseconds.
   */
  return date && new Date(date?.seconds * 1000);
};

export const clean = <T>(obj: any) => {
  /**
   * This function removes all undefined properties from an object.
   * @param {Object} obj - The object to clean.
   * @returns {Object} A new object with all undefined properties removed.
   * @example
   * const cleanedObj = clean({ a: 1, b: undefined, c: 3 });
   * console.log(cleanedObj); // Output: { a: 1, c: 3 }
   */
  return _.omitBy(obj, _.isUndefined) as T
}

export const stripHtml = (text: string) => {
  return text.replace(/<\/?[^>]+(>|$)/g, " ");
};

export const getFileExtension = (filename: string) => {
  const parts = _.split(filename, ".");
  return parts.length > 1 ? parts.pop() : "";
};

export const createSlug = (str?: any) => {
  if (!str) {
    return "";
  }
  return _.chain(str)
    .deburr() // Remove accents and convert to basic Latin letters
    .toLower() // Convert to lowercase
    .trim() // Trim leading and trailing whitespace
    .replace(/[^a-z0-9\s-]/g, "") // Remove all non-alphanumeric characters except spaces and hyphens
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with a single hyphen
    .value(); // Get the final string value
};

export const price = (
  value: any,
  minimumFractionDigits: number = 2,
  maximumFractionDigits: number = 2
): string => {
  let format = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
  return isNaN(value) ? "0" : format;
};

export const AuthErrorFilter = (
  error: AuthError,
  operation: "forgot-password" | "sign-in" = "sign-in"
) => {
  /**
   * This function filters and returns a user-friendly error message based on the provided AuthError.
   * @param {AuthError} error - The AuthError object to filter.
   * @param {string} operation - The operation being performed, either "forgot-password" or "sign-in".
   * @returns {string} A user-friendly error message.
   * @example
   * const errorMessage = AuthErrorFilter(error, "sign-in");
   * console.log(errorMessage); // Output: "Email is an invalid format. Please try another."
   * @description This function is used to filter AuthError messages and provide a more user-friendly
   * error message based on the specific error code. It handles various error scenarios such as
   * invalid email format, user disabled, user not found, wrong password, email already in
   */
  switch (true) {
    case error.code == "auth/invalid-email":
      return "Email is an invalid format. Please try another.";
    case error.code == "auth/user-disabled":
      return "Your account has been disabled and unable login.";
    case (error as unknown) == "Problem sign in" ||
      error.code == "auth/user-not-found":
      return operation == "sign-in"
        ? "User does not exists in our records. Please crosscheck your credentials."
        : "No registered user with this email.";
    case error.code == "auth/wrong-password" ||
      error.code == "auth/invalid-credential":
      return "The provided credentials are incorrect, Retry with a correct credential or reset your password.";
    case error.code == "auth/email-already-in-use":
      return "The email address is already in use. Please try another.";
    case (error as unknown) == "auth/operation-not-allowed" ||
      error.code == "auth/operation-not-allowed":
      return "Failed to sign in due to restriction. Pleast try again later or contact administrator.";
    case error.code == "auth/weak-password":
      return "Password is too weak to complete sign up. Try again with a stronger password.";
    default:
      return "Failed to complete operation. Pleast try again later, if issue persist, please contact administrator.";
  }
};
