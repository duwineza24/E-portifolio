const Resume = require("../models/resume");

const createResume = async (req, res) => {
  try {
    const { image, title, name, date, description } = req.body;
    const resume = new Resume({ image, title, name, date, description });
    await resume.save();
    res.status(201).json({
      message: "resume created!!",
      data: resume,
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
    });
  }
};
const getResume = async (req, res) => {
  try {
    const resume = await Resume.find();
    res.status(201).json({
      data: resume,
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
    });
  }
};
const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findByIdAndDelete(req.params.id);
    res.status(201).json({
      message: "resume deleted!!",
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
    });
  }
};
module.exports = { createResume, getResume, deleteResume };
