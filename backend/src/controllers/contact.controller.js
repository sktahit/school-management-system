import ContactModel from "../models/contact.model.js";

export const contactUs = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const contact = new ContactModel({ name, email, phone, subject, message });
    await contact.save();
    return res
      .status(201)
      .json({ message: "Contact form submitted successfully" });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

export const getAllContacts = async (req, res) => {
  try {
    const contacts = await ContactModel.find();
    if (!contacts || contacts.length === 0) {
      return res.status(404).json({ message: "No contacts found" });
    }

    return res.status(200).json({ contacts });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

export const deleteContact = async (req, res) => {
  try {
    const id = req.params.id;

    const contact = await ContactModel.findByIdAndDelete(id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    return res.status(200).json({ message: "Contact deleted successfully" });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};
export const deleteAllContacts = async (req, res) => {
  try {
    const result = await ContactModel.deleteMany({});
    console.log("Deleted contacts:", result.deletedCount);
    return res.status(200).json({
      message: "All contacts deleted successfully",
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};
