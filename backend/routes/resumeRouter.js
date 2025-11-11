const express = require("express");
const {
  createResume,
  getResume,
  deleteResume,
} = require("../controller/resumeController");
const router = express.Router();

router.post("/", createResume);
router.get("/", getResume);
router.delete("/:ïd", deleteResume);

module.exports = router;
