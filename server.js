const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const multer = require('multer')
const {mergePdfs} = require('./merge')
const upload = multer({ dest: 'uploads/'})
app.use('/static', express.static('public'))
const port = 3000;

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, "templates/index.html"));
});

app.post('/merge', upload.array('pdfs', 2), async (req, res) => {
  try {
    console.log(req.files)
    let d = await mergePdfs(path.join(__dirname, req.files[0].path), path.join(__dirname, req.files[1].path))
    res.download(path.join(__dirname, 'public', `${d}.pdf`));
  } catch (error) {
    console.error(error);
    res.status(500).send("Error merging PDFs");
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
});