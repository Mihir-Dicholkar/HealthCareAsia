import cloudinary from "../config/cloudinary.js";

export const uploadPDF = (
  buffer: Buffer,
  filename: string
): Promise<{ url: string; public_id: string }> => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          resource_type: "raw",
          folder: "products/pdfs",
          public_id: filename,
        },
        (error, result) => {
          if (error) return reject(error);
          resolve({
            url: result!.secure_url,
            public_id: result!.public_id,
          });
        }
      )
      .end(buffer);
  });
};
