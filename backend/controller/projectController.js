const Project = require("../models/project");

const createProject = async (req, res) => {
  try {
    const { image, title, description, link } = req.body;
    const project = new Project({ image, title, description, link });
    await project.save();
    res.status(201).json({
      message: "project created!!",
      data: project,
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
    });
  }
};
const getProject = async (req, res) => {
  try {
    const project = await Project.find();
    res.status(201).json({
      data: project,
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
    });
  }
};
const deleteProject = async (req, res) => {
  try {
    const service = await Project.findByIdAndDelete(req.params.id);
    res.status(201).json({
      message: "project deleted!!",
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
    });
  }
};
module.exports = { createProject, getProject, deleteProject };
