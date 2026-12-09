import eventModel from "../models/event.model.js";
import mongoose from "mongoose";
//
// Create a new event
export const createEvent = async (req, res) => {
  try {
    const { title, description, shortDescription, date, location, time } =
      req.body;

    if (
      !title ||
      !description ||
      !shortDescription ||
      !date ||
      !location ||
      !time
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const newEvent = new eventModel({
      title,
      description,
      shortDescription,
      date,
      location,
      time,
    });
    await newEvent.save();
    return res.status(201).json({ message: "Event created successfully" });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};
//
// Get all events

export const getAllEvents = async (req, res) => {
  try {
    const events = await eventModel.find();
    if (!events || events.length === 0) {
      return res.status(404).json({ message: "No events found" });
    }
    return res.status(200).json({ events });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

//
//Get event by id

export const getEventById = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ message: "Event id is required" });
  }
  // Validate MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid event id" });
  }
  try {
    const event = await eventModel.findById(id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    return res.status(200).json({ event });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

//
// Update event by id

export const updateEvent = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ message: "Event id is required" });
  }

  // Validate MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid event id" });
  }
  const event = await eventModel.findById(id);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  //Get upated data from request body
  const { title, description, shortDescription, date, location, time } =
    req.body;
  if (
    !title ||
    !description ||
    !shortDescription ||
    !date ||
    !location ||
    !time
  ) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    //update event
    const updatedEvent = await eventModel.findByIdAndUpdate(
      id,
      { title, description, shortDescription, date, location, time },
      { new: true },
    );
    if (updatedEvent) {
      console.log("Updated event:", updatedEvent);

      return res
        .status(200)
        .json({ message: "Event updated successfully", event: updatedEvent });
    }
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

//
// Delete event by id

export const deleteEvent = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ message: "Event id is required" });
  }
  // Validate MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid event id" });
  }
  try {
    const event = await eventModel.findByIdAndDelete(id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    return res.status(200).json({ message: "Event deleted successfully" });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};
