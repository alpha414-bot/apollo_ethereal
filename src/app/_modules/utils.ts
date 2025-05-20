import { Timestamp } from "firebase/firestore";
import _ from "lodash";

export const stripHtml = (text: string) => {
  return text.replace(/<\/?[^>]+(>|$)/g, " ");
};

export const fm = (date?: Timestamp) => {
  return date && new Date(date?.seconds * 1000);
};

export const getFileExtension = (filename: string) => {
  const parts = _.split(filename, ".");
  return parts.length > 1 ? parts.pop() : "";
};

// Function to generate a slug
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
