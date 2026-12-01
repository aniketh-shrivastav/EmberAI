import cloudinary, { getResourceType, urlCache } from "./s3.js";

export const getDownloadUrl = async (fileName) => {
  if (urlCache.has(fileName)) {
    return urlCache.get(fileName);
  }

  const resourceType = getResourceType(fileName);
  const publicId =
    resourceType === "image"
      ? fileName.replace(/\.[^.]+$/, "")
      : fileName;

  return cloudinary.url(`ember-ai/${publicId}`, {
    resource_type: resourceType,
    secure: true
  });
};
