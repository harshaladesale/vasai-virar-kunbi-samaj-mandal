
import mongoose from "mongoose";

const advertisementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: ["image", "pdf", "link"],
      required: true,
    },

    fileUrl: {
      type: String,
      default: "",
    },

    externalUrl: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Advertisement = mongoose.model(
  "Advertisement",
  advertisementSchema
);

export default Advertisement;
