const path = require("path");
const fs = require("fs");

// Carpeta donde se guardan las imágenes
const avisosFolder = path.join(__dirname, "../uploads/avisos");

// Crear carpeta si no existe
if (!fs.existsSync(avisosFolder)) {
    fs.mkdirSync(avisosFolder, { recursive: true });
}

// Base de datos simulada
const dbPath = path.join(__dirname, "../uploads/avisos_db.json");

// Crear archivo JSON si no existe
if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify([]));
}

// Leer DB
function loadDB() {
    return JSON.parse(fs.readFileSync(dbPath, "utf8"));
}

// Guardar DB
function saveDB(data) {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// ===========================
// 🔹 Obtener todos los avisos
// ===========================
exports.getAvisos = (req, res) => {
    const avisos = loadDB();
    res.json(avisos);
};

// ===========================
// 🔹 Crear aviso
// ===========================
exports.crearAviso = (req, res) => {
    const avisos = loadDB();

    const nuevo = {
        id: Date.now(),
        titulo: req.body.titulo,
        descripcion: req.body.descripcion,
        fecha: new Date().toISOString(),
        imagen: req.file ? `/uploads/avisos/${req.file.filename}` : null
    };

    avisos.push(nuevo);
    saveDB(avisos);

    res.json({ message: "Aviso creado correctamente.", aviso: nuevo });
};

// ===========================
// 🔹 Editar aviso
// ===========================
exports.editarAviso = (req, res) => {
    let avisos = loadDB();
    const id = Number(req.params.id);

    const aviso = avisos.find(a => a.id === id);
    if (!aviso) {
        return res.status(404).json({ message: "Aviso no encontrado." });
    }

    aviso.titulo = req.body.titulo || aviso.titulo;
    aviso.descripcion = req.body.descripcion || aviso.descripcion;

    if (req.file) {
        // Eliminar imagen anterior
        if (aviso.imagen) {
            const oldPath = path.join(__dirname, "..", aviso.imagen);
            if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }

        aviso.imagen = `/uploads/avisos/${req.file.filename}`;
    }

    saveDB(avisos);
    res.json({ message: "Aviso actualizado correctamente.", aviso });
};

// ===========================
// 🔹 Eliminar aviso
// ===========================
exports.eliminarAviso = (req, res) => {
    let avisos = loadDB();
    const id = Number(req.params.id);

    const aviso = avisos.find(a => a.id === id);
    if (!aviso) {
        return res.status(404).json({ message: "Aviso no encontrado." });
    }

    // Eliminar imagen
    if (aviso.imagen) {
        const imgPath = path.join(__dirname, "..", aviso.imagen);
        if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    avisos = avisos.filter(a => a.id !== id);
    saveDB(avisos);

    res.json({ message: "Aviso eliminado correctamente." });
};
