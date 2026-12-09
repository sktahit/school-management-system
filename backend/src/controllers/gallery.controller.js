import galleryModel from "../models/gallery.model.js";

import mongoose from "mongoose";

// create new gallery

export const createGallery = async (req, res) => {
  const { title, imageUrl, date } = req.body;
  console.log("req.body", title, imageUrl, date);
  if (!title || !imageUrl || !date) {
    return res.status(400).json({ message: "Alll fields are Required" });
  }

  try {
    const newGallery = new galleryModel({
      title,
      imageUrl,
      date,
    });
    await newGallery.save();
    return res
      .status(201)
      .json({ message: "Gallery created successfully", result: newGallery });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "internal sevrer error" });
  }
};

export const getAllGalleries = async (req, res) => {
  try {
    const gallery = await galleryModel.find();
    if (!gallery || gallery.length === 0) {
      return res.status(404).json({ message: "No gallery found" });
    }
    return res.status(200).json({ gallery });
  } catch (err) {
    console.log("internal server erroe");
    return res.status(500).json({ message: "internal sevrer error" });
  }
};

// get Gallery by Id

export const getGalleryById = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ message: "Event id required" });
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid event id" });
  }
  try {
    const gallery = await galleryModel.findById(id);
    if (!gallery) {
      return res.status(404).json({ message: "Gllery not found" });
    }
    return res.status(200).json({ message: "Gellery found", result: gallery });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
//
// Update gallery By ID
export const updateGallery = async (req, res) => {
  const id = req.params.id;
  const { title, imageUrl, date } = req.body;
  if (!id) {
    return res.status(400).json({ message: "id required" });
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid gallery id" });
  }
  if (!title || !imageUrl || !date) {
    return res.status(400).json({ message: "all fields required" });
  }

  try {
    const updatedGallery = await galleryModel.findByIdAndUpdate(
      id,
      { title, imageUrl, date },
      { new: true, runValidators: true },
    );
    if (!updatedGallery) {
      return res.status(404).json({ message: "Gallery not found" });
    }
    return res.status(200).json({
      message: "Gallery updated successfully",
      result: updatedGallery,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
//
// Delete Gallery by Id
export const deleteGallery = async (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ message: "id required" });
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid event id" });
  }

  try {
    const deletedGallery = await galleryModel.findByIdAndDelete(id);
    if (!deletedGallery) {
      return res.status(404).json({ message: "Gallery not found" });
    }
    return res.status(200).json({
      message: "Gallery deleted successfully",
      result: deletedGallery,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};
