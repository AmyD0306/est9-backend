// ===========================
//  IMPORTS
// ===========================
const express = require("express");
const cors = require("cors");
const path = require("path");

// ===========================
//  INICIALIZAR APP
// ===========================
const app = express();
const PORT = 3000;

// ===========================
//  MIDDLEWARES
// ===========================
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// ===========================
//  SERVIR ARCHIVOS SUBIDOS
// ===========================
const uploadsPath = path.join(__dirname, "uploads");

app.use("/uploads", express.static(uploadsPath, {
    setHeaders: (res, filePath) => {
        if (filePath.endsWith(".pdf")) {
            res.setHeader("Content-Type", "application/pdf");
            res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
        }
    }
}));

console.log("📂 SERVING FILES FROM:", uploadsPath);

// ===========================
//  RUTAS DEL SISTEMA
// ===========================

// Calendario
const calendarioRoutes = require("./routes/calendario.routes");
app.use("/api/calendario", calendarioRoutes);

// Noticias
const noticiasRoutes = require("./routes/noticias.routes");
app.use("/api/noticias", noticiasRoutes);

// Avisos
const avisosRoutes = require("./routes/avisos.routes");
app.use("/api/avisos", avisosRoutes);

// ===========================
//  ENDPOINT DE PRUEBA
// ===========================
app.get("/", (req, res) => {
    res.json({ message: "API EST 9 funcionando" });
});

// ===========================
//  SERVIDOR
// ===========================
app.listen(PORT, () => {
    console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
