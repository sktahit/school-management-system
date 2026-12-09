import mongoose from "mongoose";

import teacherModel from "../models/teacher.model.js";

// Add new Teacher
export const addTeacher = async (req, res) => {
  const { name, subject, designation, bio, image } = req.body;
  if (!name || !subject || !designation || !bio || !image) {
    return res.status(400).json({ message: "All fields required" });
  }
  try {
    const newTeacher = new teacherModel({
      name,
      subject,
      designation,
      bio,
      image,
    });
    await newTeacher.save();
    return res
      .status(201)
      .json({ message: "Teacher added successfully", result: newTeacher });
  } catch (err) {
    return res.status(500).json({ message: "internal server error" });
  }
};

// get all Teachers
export const getAllTeacher = async (req, res) => {
  try {
    const teacher = await teacherModel.find();
    if (teacher.length === 0) {
      return res.status(200).json({ message: "No teacher found found" });
    }
    return res.status(200).json({ teacher });
  } catch (err) {
    console.log("internal server erroe");
    return res.status(500).json({ message: "internal sevrer error" });
  }
};

// Get Teacher by id
export const getTeacherById = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ message: "id is required" });
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "invalid id" });
  }
  try {
    const teacher = await teacherModel.findById(id);
    if (!teacher) {
      return res.status(404).json({ message: "No teacher found" });
    }
    return res.status(200).json({ message: "Teacher found", result: teacher });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// full update teacher

export const updateTeacher = async (req, res) => {
  const id = req.params.id;
  const { name, subject, designation, bio, image } = req.body;
  if (!id) {
    return res.status(400).json({ message: "id required" });
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid teacher id" });
  }
  if (!name || !subject || !designation || !bio || !image) {
    return res.status(400).json({ message: "all fields are required" });
  }
  const fields = { name, subject, designation, bio, image };

  for (const [key, value] of Object.entries(fields)) {
    if (typeof value !== "string" || !value.trim()) {
      return res.status(400).json({
        message: "Fields must contain non-empty strings",
      });
    }
    fields[key] = value.trim();
  }

  try {
    const updatedTeacher = await teacherModel.findByIdAndUpdate(id, fields, {
      new: true,
      runValidators: true,
    });
    if (!updatedTeacher) {
      return res.status(404).json({ message: "No teacher found" });
    }
    return res.status(200).json({
      message: "Teacher updated successfully",
      result: updatedTeacher,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Parital update Teacher
export const updateTeacherPartial = async (req, res) => {
  const id = req.params.id;
  const { name, subject, designation, bio, image } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid teacher ID" });
  }
  const updateData = {};
  if (name !== undefined) updateData.name = name;
  if (subject !== undefined) updateData.subject = subject;
  if (designation !== undefined) updateData.designation = designation;
  if (bio !== undefined) updateData.bio = bio;
  if (image !== undefined) updateData.image = image;
  if (Object.keys(updateData).length === 0) {
    return res.status(400).json({ message: "No fields provied to update" });
  }
  // Validate string value
  for (const [key, value] of Object.entries(updateData)) {
    if (typeof value !== "string" || !value.trim()) {
      return res
        .status(400)
        .json({ message: "filed must contain non empty string" });
    }
    updateData[key] = value.trim();
  }
  try {
    const updatedTeacher = await teacherModel.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true },
    );
    if (!updatedTeacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    return res.status(200).json({
      message: "Teacher partially updated successfully",
      result: updatedTeacher,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Remove Teacher

export const removeTeacher = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ message: "id required" });
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid teacher id" });
  }
  try {
    const deletedTeacher = await teacherModel.findByIdAndDelete(id);
    if (!deletedTeacher) {
      return res.status(404).json({ message: "teacher not found" });
    }
    return res
      .status(200)
      .json({ message: "Teacher deleted", result: deletedTeacher });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
