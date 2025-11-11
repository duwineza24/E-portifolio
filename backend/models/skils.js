const mongoose = require("mongoose");
const SkillSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
});
module.exports = mongoose.model("skills", SkillSchema);
