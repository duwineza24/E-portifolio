const express = require("express");
const {
  createSkill,
  getSkill,
  deleteSkill,
} = require("../controller/skillController");
const router = express.Router();

router.post("/", createSkill);
router.get("/", getSkill);
router.delete("/:id", deleteSkill);

module.exports = router;
