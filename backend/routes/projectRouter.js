const express = require("express");
const {
  createProject,
  getProject,
  deleteProject,
} = require("../controller/projectController");
const router = express.Router();

router.post("/", createProject);
router.get("/", getProject);
router.delete("/:ïd", deleteProject);

module.exports = router;
