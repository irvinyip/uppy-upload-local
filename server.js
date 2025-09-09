const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

app.use(express.static(__dirname));

// Handle file uploads
app.post('/upload', (req, res) => {
  let uploadDir;
  if (req.query.f) {
    uploadDir = path.join(__dirname, 'uploads', req.query.f);
  } else {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const sessionTimestamp = `${year}${month}${day}${hours}${minutes}${seconds}`;
    uploadDir = path.join(__dirname, 'uploads', sessionTimestamp.toString());
  }

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname);
    }
  });

  const upload = multer({ storage: storage }).single('file');

  upload(req, res, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    res.json({
      success: true,
      file: req.file
    });
  });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});