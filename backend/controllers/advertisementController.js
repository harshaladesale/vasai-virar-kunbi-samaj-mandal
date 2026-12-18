import fs from "fs";
import path from "path";
import Advertisement from "../models/Advertisement.js";

// Get all active advertisements
export const getAdvertisements = async (req, res) => {
  try {
    const advertisements = await Advertisement.find({
      isActive: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      advertisements,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add advertisement
export const addAdvertisement = async (req, res) => {
  try {
    const { title, type, externalUrl } = req.body;

    if (!title || !type) {
      return res.status(400).json({
        success: false,
        message: "Title and advertisement type are required.",
      });
    }

    if (!["image", "pdf", "link"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid advertisement type.",
      });
    }

    const fileUrl = req.file
      ? `/uploads/advertisements/${req.file.filename}`
      : "";

    if (["image", "pdf"].includes(type) && !req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image or PDF file.",
      });
    }

    if (type === "link" && !externalUrl) {
      return res.status(400).json({
        success: false,
        message: "External URL is required.",
      });
    }

    const advertisement = await Advertisement.create({
      title,
      type,
      fileUrl,
      externalUrl: type === "link" ? externalUrl : "",
    });

    res.status(201).json({
      success: true,
      message: "Advertisement added successfully.",
      advertisement,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete advertisement
export const deleteAdvertisement = async (req, res) => {
  try {
    const advertisement = await Advertisement.findByIdAndDelete(
      req.params.id
    );

    if (!advertisement) {
      return res.status(404).json({
        success: false,
        message: "Advertisement not found.",
      });
    }

    // Delete uploaded file from server
    if (advertisement.fileUrl) {
      const filePath = path.join(
        process.cwd(),
        advertisement.fileUrl.replace(/^\/uploads\//, "uploads/")
      );

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    res.status(200).json({
      success: true,
      message: "Advertisement deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
