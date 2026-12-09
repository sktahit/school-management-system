import NoticeModel from "../models/notice.model.js";

import mongoose from "mongoose";

// create new Notice

export const createNotice = async (req, res) => {
  const { title, description, date, category } = req.body;
  if (!title || !description || !date || !category) {
    return res.status(400).json({ message: "Alll fields are Required" });
  }

  try {
    const newNotice = new NoticeModel({
      title,
      description,
      date,
      category,
    });
    await newNotice.save();
    return res
      .status(201)
      .json({ message: "Notice created successfully", result: newNotice });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "internal sevrer error" });
  }
};
// get All Notice
export const getAllNotice = async (req, res) => {
  try {
    const notice = await NoticeModel.find();
    if (notice.length === 0) {
      return res.status(404).json({ message: "No notice found" });
    }
    return res.status(200).json({ notice });
  } catch (err) {
    console.log("internal server erroe");
    return res.status(500).json({ message: "internal sevrer error" });
  }
};

// get Notice by Id

export const getNoticeById = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ message: "Notice  id required" });
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid Notice id" });
  }
  try {
    const notice = await NoticeModel.findById(id);
    if (!notice) {
      return res.status(404).json({ message: "Notice not found" });
    }
    return res.status(200).json({ message: "Notice found", result: notice });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
//
// Update notice By ID
export const updateNotice = async (req, res) => {
  const id = req.params.id;
  const { title, description, date, category } = req.body;
  if (!id) {
    return res.status(400).json({ message: "id required" });
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid notice id" });
  }
  if (!title || !description || !date || !category) {
    return res.status(400).json({ message: "all fields required" });
  }

  try {
    const updateNotice = await NoticeModel.findByIdAndUpdate(
      id,
      { title, description, date, category },
      { new: true, runValidators: true },
    );
    if (!updateNotice) {
      return res.status(404).json({ message: "Notice not found" });
    }
    return res.status(200).json({
      message: "Notice updated successfully",
      result: updateNotice,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
//
// Delete Notice by Id
export const deleteNotice = async (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ message: "id required" });
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid event id" });
  }

  try {
    const deletedNotice = await NoticeModel.findByIdAndDelete(id);
    if (!deletedNotice) {
      return res.status(404).json({ message: "Notice not found" });
    }
    return res.status(200).json({
      message: "Notice deleted successfully",
      result: deletedNotice,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};
