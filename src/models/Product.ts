import { Schema, model, Document } from "mongoose";
export interface IProduct extends Document {
  name: string;

  category?: 
    | "Caps&Tabs"
    | "Injectables"
    | "eye-drops"
    | "Ointment"
    | "Cosmetics";

  genericName?: string;
  strength?: string;
  packSize?: string;
  description?: string;

  previewImage?: {
    url: string;
    filename: string;
  };

  coas?: {
    coaNumber: string;
    pdfs: {
      url: string;
      filename: string;
    }[];
  }[];

  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },

    category: {
      type: String,
      enum: ["Caps&Tabs", "Injectables", "eye-drops r", "Ointment", "Cosmetics"],
    },

    genericName: String,
    strength: String,
    packSize: String,
    description: String,

    previewImage: {
      url: String,
      filename: String,
    },

    coas: [
      {
        coaNumber: { type: String, required: true },
        pdfs: [
          {
            url: String,
            filename: String,
          },
        ],
      },
    ],
  },
  { timestamps: true }
);


export default model<IProduct>("Product", ProductSchema);
