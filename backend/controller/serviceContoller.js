const Service = require("../models/services");

const createService = async (req, res) => {
  try {
    const { image, title, description } = req.body;
    const service = new Service({ image, title, description });
    await service.save();
    res.status(201).json({
      message: "service created!!",
      data: service,
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
    });
  }
};
const getService = async (req, res) => {
  try {
    const service = await Service.find();
    res.status(201).json({
      data: service,
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
    });
  }
};
const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    res.status(201).json({
      message: "service deleted!!",
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
    });
  }
};
module.exports = { createService, getService, deleteService };
