// src/types/Product.ts
export type Product = {
  _id: string;
  name: string;
  genericName?: string;
  strength?: string;
  description?: string;
  category?: "Caps/Tabs" | "Injectables" | "Eye-Drops" | "Ointment" | "Cosmetics";

  previewImage?: {
    url: string;
    filename: string;
  };

  coas?: ProductCOA[];
};

export type ProductCOA = {
  coaNumber: string;
  pdfs: ProductPDF[];
};

export type ProductPDF = {
  url: string;
  public_id: string;
  filename: string;
};
