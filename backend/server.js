const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 1000;

const skillRouter = require("./routes/skillRouter");
const serviceRouter = require("./routes/serviceRouter");
const resumeRouter = require("./routes/resumeRouter");
const projectRouter = require("./routes/projectRouter");

app.use("/api/skill", skillRouter);
app.use("/api/service", serviceRouter);
app.use("/api/resume", resumeRouter);
app.use("/api/project", projectRouter);

mongoose
  .connect("mongodb://localhost:27017/Folio")
  .then(() => {
    console.log("Mongodb connected");
    app.listen(PORT, () => {
      console.log("Server is running on port", PORT);
    });
  })
  .catch((e) => console.log("Error connecting to MongoDB:", e));
