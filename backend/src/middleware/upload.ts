import multer from "multer";
import path from "path";
import fs from "fs";

const baseUploadPath = path.join(process.cwd(), "uploads");

// Ensure folder exists
const ensureDir = (dir: string) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = "others";

    if (file.fieldname === "previewImage") folder = "images";
    if (file.fieldname.startsWith("coas") || file.fieldname === "pdfFiles")
      folder = "pdfs"; // PDFs go to uploads/pdfs

    const fullPath = path.join(baseUploadPath, folder);
    ensureDir(fullPath);
    cb(null, fullPath);
  },

  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

// Export multer middleware
export const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max
  },
});
