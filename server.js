const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

let videos = [];

app.post("/upload", upload.single("video"), (req, res) => {
  videos.push({
    name: req.file.originalname,
    url: "/uploads/" + req.file.filename
  });

  res.json({ success: true });
});

app.get("/videos", (req, res) => {
  res.json(videos);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});