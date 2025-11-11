const express = require("express");
const {
  createService,
  getService,
  deleteService,
} = require("../controller/serviceContoller");
const router = express.Router();

router.post("/", createService);
router.get("/", getService);
router.delete("/:ïd", deleteService);

module.exports = router;
