import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

export const urlCache = new Map();

export const getResourceType = (hint = "") => {
  const lower = hint.toLowerCase();
  if (
    lower.startsWith("image/") ||
    /\.(png|jpe?g|webp|gif|svg)$/.test(lower)
  ) {
    return "image";
  }
  return "raw";
};

export default cloudinary;
