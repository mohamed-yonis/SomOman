import cloudinary from "../../config/cloudinary.js";
import ApiError from "../utils/ApiError.js";

const uploadDocumentToCloudinary = async (file) => {
  if (!file) return null;

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "somoman/documents",
        resource_type: "auto",
      },
      (error, result) => {
        if (error) {
          reject(new ApiError(500, "Failed to upload document", error));
        } else {
          resolve(result.secure_url);
        }
      }
    );

    uploadStream.end(file.buffer);
  });
};

export { uploadDocumentToCloudinary };


