const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

// Configuración de Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads/noticias"));
    },
    filename: (req, file, cb) => {
        const unique = Date.now() + "-" + file.originalname;
        cb(null, unique);
    }
});

const upload = multer({ storage });

// ================================
// RUTAS SIN CONTROLLER (FUNCIONAN YA)
// ================================

// Obtener todas las noticias
router.get("/", (req, res) => {
    res.json([
        {
            id: 1,
            titulo: "Bienvenido a Noticias",
            descripcion: "Este es un ejemplo de noticia.",
            imagen: null,
            fecha: "2025-01-08"
        }
    ]);
});


// Crear noticia
router.post("/crear", upload.single("imagen"), (req, res) => {
    res.json({
        message: "Noticia creada correctamente",
        body: req.body,
        file: req.file
    });
});

// Editar noticia
router.put("/editar/:id", upload.single("imagen"), (req, res) => {
    res.json({
        message: `Noticia ${req.params.id} editada correctamente`,
        body: req.body,
        file: req.file
    });
});

// Eliminar noticia
router.delete("/eliminar/:id", (req, res) => {
    res.json({
        message: `Noticia ${req.params.id} eliminada correctamente`
    });
});

// Exportar
module.exports = router;
