import cloudinary from "../config/cloudinary.js";

export const uploadImage = async (buffer: Buffer, folder = "products/images") => {
  return new Promise<any>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    stream.end(buffer);
  });
};

export const uploadPDF = async (
  buffer: Buffer,
  filename: string,
  folder = "products/pdfs"
) => {
  return new Promise<any>((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        folder,
            resource_type: "raw",
        access_mode: "public", 
        public_id: filename.replace(/\..+$/, ""),
        format: "pdf",                 // 🔴 REQUIRED
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    ).end(buffer);
  });
};
