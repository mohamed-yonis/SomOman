import multer from "multer";
import ApiError from "../utils/ApiError.js";

const MAX_FILE_SIZE_MB = 5;

const storage = multer.memoryStorage();

const fileFilter = (_req, file, cb) => {
  const allowedMimeTypes = ["image/jpeg", "image/png", "application/pdf"];

  if (!allowedMimeTypes.includes(file.mimetype)) {
    return cb(
      new ApiError(
        400,
        "Invalid file type. Only JPG, PNG, and PDF are allowed."
      )
    );
  }
  cb(null, true);
};

const upload = multer({
  storage,
  limits: {
    fileSize: MAX_FILE_SIZE_MB * 1024 * 1024,
  },
  fileFilter,
});

const uploadSingleDocument = upload.single("document");

export { uploadSingleDocument };
