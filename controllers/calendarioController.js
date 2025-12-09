const path = require("path");
const fs = require("fs");

// Carpeta donde se guardarán los archivos del calendario
const calendarioFolder = path.join(__dirname, "../uploads/calendario");

// Crear carpeta si no existe
if (!fs.existsSync(calendarioFolder)) {
    fs.mkdirSync(calendarioFolder, { recursive: true });
}

// ================================
// GET — Obtener el calendario actual
// ================================
exports.getCalendario = (req, res) => {
    const files = fs.readdirSync(calendarioFolder);

    if (files.length === 0) {
        return res.json({ url: null });
    }

    // Tomar SIEMPRE el archivo más reciente
    const lastFile = files
        .map(f => ({
            name: f,
            time: fs.statSync(path.join(calendarioFolder, f)).mtime.getTime()
        }))
        .sort((a, b) => b.time - a.time)[0].name;

    res.json({ url: `/uploads/calendario/${lastFile}` });
};

// ================================
// POST — Subir nuevo calendario
// ================================
exports.uploadCalendario = (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No se envió ningún archivo." });
    }

    // Borrar archivos viejos
    const existingFiles = fs.readdirSync(calendarioFolder);
    existingFiles.forEach(f => fs.unlinkSync(path.join(calendarioFolder, f)));

    // Multer YA creó el archivo correctamente. NO mover, NO renombrar.
    const fileUrl = `/uploads/calendario/${req.file.filename}`;

    return res.json({
        message: "Calendario actualizado correctamente.",
        url: fileUrl
    });
};
