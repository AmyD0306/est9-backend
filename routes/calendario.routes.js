const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();
const controller = require("../controllers/calendarioController");

// === CONFIGURACIÓN MULTER (guarda DIRECTO EN uploads/calendario) ===
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads/calendario"));
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    }
});

const upload = multer({ storage });

// GET calendario
router.get("/", controller.getCalendario);

// POST subir calendario
router.post("/upload", upload.single("file"), controller.uploadCalendario);

module.exports = router;
