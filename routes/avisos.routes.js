const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

// Configuración de Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads/avisos"));
    },
    filename: (req, file, cb) => {
        const unique = Date.now() + "-" + file.originalname;
        cb(null, unique);
    }
});

const upload = multer({ storage });

// ================================
// RUTAS SIN CONTROLLER
// ================================

// Obtener todos los avisos
router.get("/", (req, res) => {
    res.json([
        {
            id: 1,
            titulo: "Aviso importante",
            descripcion: "Este es un aviso de ejemplo.",
            archivo: null,
            fecha: "2025-01-08"
        }
    ]);
});

// Crear aviso
router.post("/crear", upload.single("archivo"), (req, res) => {
    res.json({
        message: "Aviso creado correctamente",
        body: req.body,
        file: req.file
    });
});

// Editar aviso
router.put("/editar/:id", upload.single("archivo"), (req, res) => {
    res.json({
        message: `Aviso ${req.params.id} editado correctamente`,
        body: req.body,
        file: req.file
    });
});

// Eliminar aviso
router.delete("/eliminar/:id", (req, res) => {
    res.json({
        message: `Aviso ${req.params.id} eliminado correctamente`
    });
});

module.exports = router;
