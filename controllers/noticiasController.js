const express = require("express");
const multer = require("multer");
const path = require("path");
const controller = require("../controllers/noticiasController");

const router = express.Router();

// ================================
//  CONFIG MULTER (guardar imágenes)
// ================================
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads/noticias"));
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    }
});

const upload = multer({ storage });

// ================================
//  RUTAS
// ================================

// Obtener todas
router.get("/", controller.getNoticias);

// Crear noticia (texto + imagen)
router.post("/crear", upload.single("imagen"), controller.crearNoticia);

// Editar noticia
router.post("/editar/:id", upload.single("imagen"), controller.editarNoticia);

// Eliminar noticia
router.delete("/eliminar/:id", controller.eliminarNoticia);

module.exports = router;
