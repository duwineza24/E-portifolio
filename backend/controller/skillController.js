const Skill = require("../models/skils");

const createSkill = async (req, res) => {
  try {
    const { image, name } = req.body;
    const skill = new Skill({ image, name });
    await skill.save();
    res.status(201).json({
      message: "Skill created!",
      data: skill,
      success: true,
    });
  } catch (e) {
    res.status(500).json({
      message: "Error creating skill",
      error: e.message,
    });
  }
};

const getSkill = async (req, res) => {
  try {
    const skills = await Skill.find();

    res.status(200).json({ data: skills, success: true });
  } catch (e) {
    res.status(500).json({
      message: "Error fetching skills",
      error: e.message,
    });
  }
};

const deleteSkill = async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.status(200).json({
      message: "Skill deleted successfully!",
      success: true,
    });
  } catch (e) {
    res.status(500).json({
      message: "Error deleting skill",
      error: e.message,
    });
  }
};

module.exports = { createSkill, getSkill, deleteSkill };
