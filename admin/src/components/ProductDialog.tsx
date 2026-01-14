import React, { useEffect, useRef, useState } from "react";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog"; // adjust imports
import { Input } from "./ui/input"; // adjust imports
import { Label } from "./ui/label"; // adjust imports
import { Button } from "./ui/button"; // adjust imports
import api from "../lib/api"; // adjust API import
import type { Product } from "../types/Product";
import { toast } from "react-toastify";
import Quill from "quill";

type Props = {
  product?: Product;
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

export default function ProductDialog({
  product,
  open,
  onClose,
  onSuccess,
}: Props) {
  const [previewImage, setPreviewImage] = useState<File | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [coas, setCoas] = useState<{ coaNumber: string; files: File[] }[]>(
    product?.coas?.map((c) => ({
      coaNumber: c.coaNumber,
      files: [],
    })) || [{ coaNumber: "", files: [] }]
  );

  const quillRef = useRef<HTMLDivElement>(null);

  const quillInstance = useRef<Quill | null>(null);

  const [description, setDescription] = useState(product?.description || "");
  const initQuill = () => {
    if (!quillRef.current || quillInstance.current) return;

    console.log("🟢 Quill initializing...");

    quillInstance.current = new Quill(quillRef.current, {
      theme: "snow",
      placeholder: "Write detailed product description...",
      modules: {
        toolbar: [
          [{ header: [1, 2, false] }],
          ["bold", "italic", "underline"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link"],
          ["clean"],
        ],
      },
    });

    quillInstance.current.on("text-change", () => {
      setDescription(quillInstance.current!.root.innerHTML);
    });

    quillInstance.current.root.innerHTML = product?.description || "";
  };


  useEffect(() => {
  if (product) {
    setPreviewImage(null); // reset, or set to product.previewImage if you want
    setFiles([]); // reset uploaded files
    setCoas(
      product.coas?.map((c) => ({
        coaNumber: c.coaNumber,
        files: [], // we don't load actual File objects from backend
      })) || [{ coaNumber: "", files: [] }]
    );
    setDescription(product.description || "");

    // Update Quill content if instance already exists
    if (quillInstance.current) {
      quillInstance.current.root.innerHTML = product.description || "";
    }
  } else {
    // reset form for "Add New Product"
    setPreviewImage(null);
    setFiles([]);
    setCoas([{ coaNumber: "", files: [] }]);
    setDescription("");
    if (quillInstance.current) quillInstance.current.root.innerHTML = "";
  }
}, [product]);

  const addCoa = () => setCoas([...coas, { coaNumber: "", files: [] }]);

  const removeCoa = (index: number) =>
    setCoas(coas.filter((_, i) => i !== index));

  const updateCoaNumber = (index: number, value: string) => {
    const updated = [...coas];
    updated[index].coaNumber = value;
    setCoas(updated);
  };

  const updateCoaFiles = (index: number, files: File[]) => {
    const updated = [...coas];
    updated[index].files = files;
    setCoas(updated);
  };

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
    const formEl = e.currentTarget;
  const rawFormData = new FormData(formEl);
  const formData = new FormData();

 rawFormData.forEach((value, key) => {
    if (typeof value === "string") {
      formData.append(key, value);
    }
  });

  /* ---------- Preview Image ---------- */
  if (previewImage) {
    formData.append("previewImage", previewImage);
  }

  /* ---------- Description (Quill) ---------- */
  formData.append("description", description);

  /* ---------- COAs ---------- */
  coas.forEach((coa, index) => {
    formData.append(`coas[${index}][coaNumber]`, coa.coaNumber);

    coa.files.forEach((file) => {
      formData.append(`coas[${index}][pdfs]`, file);
    });
  });

  /* ---------- DEBUG (keep for now) ---------- */
  for (let pair of formData.entries()) {
    console.log(pair[0], pair[1]);
  }

  try {
    if (product?._id) {
      await api.put(`/products/${product._id}`, formData);
      toast.success("Product updated successfully!");
    } else {
      await api.post("/products", formData);
      toast.success("Product created successfully!");
    }

    onSuccess();
    onClose();
  } catch (err) {
    console.error(err);
    toast.error("Error saving product. Please try again.");
  }
};

  if (!open) return null;

  return (
    <div className="bg-white w-full max-w-3xl p-6 rounded-xl shadow-xl">
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="max-w-4qxl max-h-[90vh] scrollbar-thin w-full bg-white border border-gray-100 shadow-xl rounded-2xl p-0 overflow-auto animate-in fade-in-0 zoom-in-95 duration-200"
        >
          <DialogHeader className="px-8 py-6 bg-linear-to-r from-blue-50 to-indigo-50 border-b border-gray-100">
            <DialogTitle className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                {product?._id ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              {product?._id ? "Edit Product" : "Add New Product"}
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-2 ml-10">
              {product?._id
                ? "Update product information below"
                : "Fill out the details to add a product"}
            </p>
          </DialogHeader>

          <div className="px-8 py-6 bg-gray-50">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Grid layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Product Name */}
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                    Product Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    name="name"
                    defaultValue={product?.name}
                    required
                    className="rounded-lg border-gray-200 bg-white px-4 py-2.5 text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 shadow-sm"
                  />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-gray-700">
                    Category
                  </Label>
                  <select
                    name="category"
                    defaultValue={product?.category || ""}
                    className="w-full rounded-lg border-gray-200 bg-white px-4 py-2.5 text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 shadow-sm"
                  >
                    <option value="">Select a category</option>
                    <option value="Caps&Tabs">Caps/Tabs</option>
                    <option value="Injectables">Injectables</option>
                    <option value="eye-drops">Eye-Drops</option>
                    <option value="Ointment">Ointment</option>
                  
                  </select>
                </div>

                {/* Generic Name */}
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-gray-700">
                    Generic Name
                  </Label>
                  <Input
                    name="genericName"
                    defaultValue={product?.genericName}
                    className="rounded-lg border-gray-200 bg-white px-4 py-2.5 text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 shadow-sm"
                  />
                </div>

                {/* Strength */}
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-gray-700">
                    Strength
                  </Label>
                  <Input
                    name="strength"
                    defaultValue={product?.strength}
                    placeholder="e.g. 500mg"
                    className="rounded-lg border-gray-200 bg-white px-4 py-2.5 text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 shadow-sm"
                  />
                </div>

                {/* Pack Size */}

                {/* Preview Image */}
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-gray-700">
                    Preview Image
                  </Label>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setPreviewImage(e.target.files?.[0] || null)
                    }
                    className="rounded-lg cursor-pointer border-gray-200 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 file:bg-blue-50 file:text-blue-700 file:border-blue-200 file:px-4 file:py-2 file:rounded-md file:mr-4 file:border file:cursor-pointer file:font-medium transition-all duration-200 shadow-sm"
                  />
                  {previewImage && (
                    <img
                      src={URL.createObjectURL(previewImage)}
                      alt="Preview"
                      className="mt-2 w-32 h-32 object-cover rounded-lg border"
                    />
                  )}
                </div>

                {/* Multiple PDF Uploads */}
                <div className="space-y-4 col-span-2">
                  <Label className="text-sm font-semibold text-gray-700">
                    COA Numbers & PDFs
                  </Label>

                  {coas.map((coa, index) => (
                    <div
                      key={index}
                      className="rounded-xl border bg-white p-4 space-y-3 shadow-sm"
                    >
                      <div className="flex gap-3 items-center">
                        <Input
                          placeholder="COA Number"
                          value={coa.coaNumber}
                          onChange={(e) =>
                            updateCoaNumber(index, e.target.value)
                          }
                          required
                        />

                        {coas.length > 1 && (
                          <Button
                            type="button"
                            variant="destructive"
                            onClick={() => removeCoa(index)}
                          >
                            Remove
                          </Button>
                        )}
                      </div>

                      <Input
                        type="file"
                        accept=".pdf"
                        multiple
                        onChange={(e) =>
                          updateCoaFiles(
                            index,
                            Array.from(e.target.files || [])
                          )
                        }
                      />

                      {coa.files.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {coa.files.map((f, i) => (
                            <span
                              key={i}
                              className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded"
                            >
                              {f.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  <Button
                    type="button"
                    variant="outline"
                    onClick={addCoa}
                    className="w-fit"
                  >
                    + Add Another COA
                  </Button>
                </div>
              </div>

              <div className="space-y-2 col-span-2">
                <Label className="text-sm font-semibold text-gray-700">
                  Description
                </Label>

                <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div
                    ref={(el) => {
                      if (!el) return;
                      quillRef.current = el;

                      // delay until Dialog portal finishes mounting
                      setTimeout(initQuill, 0);
                    }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="rounded-lg px-6 py-2.5 border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 font-medium"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="rounded-lg px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-200 font-medium flex items-center gap-2"
                >
                  Save Product
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
