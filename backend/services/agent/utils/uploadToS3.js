import cloudinary, { getResourceType, urlCache } from "./s3.js";

export const uploadToS3 = (buffer, fileName, contentType) => {
  const resourceType = getResourceType(contentType || fileName);
  // Strip extension for image public_id so Cloudinary doesn't double-append it
  const publicId =
    resourceType === "image"
      ? fileName.replace(/\.[^.]+$/, "")
      : fileName;

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "ember-ai",
        public_id: publicId,
        resource_type: resourceType,
        overwrite: true
      },
      (error, result) => {
        if (error) return reject(error);
        urlCache.set(fileName, result.secure_url);
        resolve(fileName);
      }
    );

    stream.end(buffer);
  });
};
