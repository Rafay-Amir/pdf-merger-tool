# 📄 PDFX — PDF Merger Tool

A lightweight web-based PDF merger built with Node.js and Express.js.  
PDFX allows users to upload two PDF files and combine them into a single PDF document.

## ✨ Features

- 🔄 Merge two PDF files into one
- 📤 Upload PDF files through a simple web interface
- ⚡ Fast PDF processing
- 💾 Automatically download the merged PDF
- 📱 Responsive interface with Bootstrap
- 🧹 Automatically handles temporary uploaded files

## 🛠️ Tech Stack

### Backend

- **Node.js** — JavaScript runtime
- **Express.js** — Web framework
- **Multer** — File upload handling
- **pdf-merger-js** — PDF merging

### Frontend

- **HTML5** — Page structure
- **CSS3** — Styling
- **Bootstrap 4.6** — UI framework
- **JavaScript** — Bootstrap functionality

## 📁 Project Structure

```text
pdf-merger-tool/
├── public/
│   └── Generated PDF files
├── templates/
│   └── index.html
├── uploads/
│   └── Temporary uploaded files
├── server.js
├── merge.js
├── package.json
├── package-lock.json
└── .gitignore

🚀 Getting Started

Prerequisites

Make sure you have the following installed:

Node.js v18 or higher
npm
Installation

1. Clone the repository

git clone https://github.com/Rafay-Amir/pdf-merger-tool.git
cd pdf-merger-tool

2. Install dependencies

npm install

3. Create required directories

mkdir uploads public
If these directories already exist, you can skip this step.

4. Start the server
npm start

5. Open the application

Open: http://localhost:3000

💻 Usage
Open http://localhost:3000
Select two PDF files
Click Submit
Wait for the PDFs to be processed
The merged PDF will automatically download

Note: The current version supports exactly 2 PDF files per merge operation.

🔌 API Endpoints
Method	Endpoint	Description
GET	/	Serves the main application page
POST	/merge	Uploads and merges two PDF files

POST /merge

Content-Type: multipart/form-data

Field: pdfs

Maximum files: 2

⚙️ Configuration

The application currently runs on port 3000.

To change the port, update the following line in server.js:

const port = 3000;

📌 Current Limitations
Supports exactly two PDF files per merge operation
PDF files are processed locally by the server
No database is required

👨‍💻 Author

Rafay Amir

GitHub: @Rafay-Amir

📄 License

This project is licensed under the ISC License.