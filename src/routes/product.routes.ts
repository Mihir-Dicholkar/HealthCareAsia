import { Router } from "express";
import Product from "../models/Product.js";
import { upload } from "../middleware/upload.js";
import fs from "fs";
import path from "path";
import { Request } from "express";

// Extend Request only for this file
interface ProductRequest extends Request {
  files?:
    | {
        [fieldname: string]: Express.Multer.File[];
      }
    | Express.Multer.File[];
}
const router = Router();

// CREATE PRODUCT
router.post(
  "/",
   upload.any(), // ✅ REQUIRED for dynamic COA fields
  async (req: ProductRequest, res) => {
    try {
      console.log("REQ BODY:", req.body);
console.log(
  "REQ FILES:",
  (req.files as Express.Multer.File[])?.map((f) => ({
    field: f.fieldname,
    name: f.originalname,
    savedAs: f.filename,
  }))
);

      const {
        name,
        category,
        genericName,
        strength,
        packSize,
        description,
      } = req.body;

      const product: any = {
        name,
        category,
        genericName,
        strength,
        packSize,
        description,
        coas: [],
      };

      /* ---------- Preview Image ---------- */
      const previewImage = (req.files as Express.Multer.File[])?.find(
        (file) => file.fieldname === "previewImage"
      );

      if (previewImage) {
        product.previewImage = {
          url: `/uploads/images/${previewImage.filename}`,
          filename: previewImage.filename,
        };
      }

      /* ---------- Parse COAs ---------- */
      const coaMap: Record<string, any> = {};
      console.log("COA MAP AFTER BODY PARSE:", coaMap);

        // 1️⃣ Read COA numbers from body
  if (Array.isArray(req.body.coas)) {
  req.body.coas.forEach((coa: any, index: number) => {
    coaMap[index] = {
      coaNumber: coa.coaNumber,
      pdfs: [],
    };
  });
}
      

      // 2️⃣ Attach PDFs to matching COA index
      (req.files as Express.Multer.File[]).forEach((file) => {
        const match = file.fieldname.match(/coas\[(\d+)\]\[pdfs\]/);
        if (!match) return;

        const index = match[1];
        coaMap[index]?.pdfs.push({
          url: `/uploads/pdfs/${file.filename}`,
          filename: file.originalname,
        });
      });
            console.log("COA MAP AFTER FILE ATTACH:", coaMap  );
      product.coas = Object.values(coaMap);
     console.log(
        "FINAL PRODUCT TO SAVE:",
        JSON.stringify(product, null, 2)
      );

      const created = await Product.create(product);
      res.status(201).json(created);
    } catch (err) {
      console.error("CREATE PRODUCT ERROR:", err);
      res.status(500).json({ message: "Failed to create product" });
    }
  }
);


// GET ALL PRODUCTS
router.get("/", async (_req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error("GET PRODUCTS ERROR:", err);
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

// GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    console.error("GET PRODUCT ERROR:", err);
    res.status(500).json({ message: "Failed to fetch product" });
  }
});
router.put(
  "/:id",
  upload.any(),
  async (req: ProductRequest, res) => {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      const {
        name,
        category,
        genericName,
        strength,
        packSize,
        description,
      } = req.body;

      /* ---------- Basic fields ---------- */
      product.name = name ?? product.name;
      product.category = category ?? product.category;
      product.genericName = genericName ?? product.genericName;
      product.strength = strength ?? product.strength;
      product.packSize = packSize ?? product.packSize;
      product.description = description ?? product.description;

      /* ---------- Preview Image ---------- */
      const previewImage = (req.files as Express.Multer.File[])?.find(
        (f) => f.fieldname === "previewImage"
      );

      if (previewImage) {
        product.previewImage = {
          url: `/uploads/images/${previewImage.filename}`,
          filename: previewImage.filename,
        };
      }

      /* ---------- COAs (REPLACE if sent) ---------- */
/* ---------- COAs (MERGE, not replace) ---------- */
if (Array.isArray(req.body.coas)) {
  const existingCoas = product.coas || [];
  const coaMap: Record<number, any> = {};

  // 1️⃣ Initialize from existing COAs
  existingCoas.forEach((coa, index) => {
    coaMap[index] = {
      coaNumber: coa.coaNumber,
      pdfs: [...(coa.pdfs || [])], // 👈 preserve PDFs
    };
  });

  // 2️⃣ Update COA numbers from request
  req.body.coas.forEach((coa: any, index: number) => {
    coaMap[index] = {
      coaNumber: coa.coaNumber,
      pdfs: coaMap[index]?.pdfs || [],
    };
  });

  // 3️⃣ Handle uploaded PDFs
  (req.files as Express.Multer.File[]).forEach((file) => {
    const match = file.fieldname.match(/coas\[(\d+)\]\[pdfs\]/);
    if (!match) return;

    const index = Number(match[1]);

    if (!coaMap[index]) {
      coaMap[index] = { coaNumber: "", pdfs: [] };
    }

    coaMap[index].pdfs.push({
      url: `/uploads/pdfs/${file.filename}`,
      filename: file.originalname,
    });
  });

  product.coas = Object.values(coaMap);
}

      const updated = await product.save();
      res.json(updated);
    } catch (err) {
      console.error("UPDATE PRODUCT ERROR:", err);
      res.status(500).json({ message: "Failed to update product" });
    }
  }
);



const deleteLocalFile = (fileUrl?: string) => {
  if (!fileUrl) return;

  // remove leading slash if present
  const relativePath = fileUrl.startsWith("/")
    ? fileUrl.slice(1)
    : fileUrl;

  const filePath = path.join(process.cwd(), relativePath);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};
// DELETE PRODUCT
// DELETE PRODUCT
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // ✅ Delete preview image
    if (product.previewImage?.url) {
      deleteLocalFile(product.previewImage.url);
    }

    // ✅ Delete COA PDFs
    if (product.coas?.length) {
      product.coas.forEach((coa) => {
        deleteLocalFile(coa.url);
      });
    }

    // ✅ Delete DB record
    await product.deleteOne();

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error("DELETE PRODUCT ERROR:", err);
    res.status(500).json({ message: "Failed to delete product" });
  }
});



export default router;
