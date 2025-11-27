const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "..", "pacientes.json");

function readData() {
    try {
        if (!fs.existsSync(dataPath)) return [];
        const raw = fs.readFileSync(dataPath, "utf8");
        return raw ? JSON.parse(raw) : [];
    } catch (err) {
        console.error("Error leyendo pacientes.json:", err);
        return [];
    }
}

function writeData(data) {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), "utf8");
}

router.get("/", (req, res) => {
    const data = readData();
    res.json(data);
});

router.get("/:id", (req, res) => {
    const data = readData();
    const paciente = data.find(p => String(p.id) === String(req.params.id));
    if (!paciente) return res.status(404).json({ mensaje: "Paciente no encontrado" });
    res.json(paciente);
});

router.post("/", (req, res) => {
    const data = readData();
    const nuevo = req.body || {};
    nuevo.id = data.length ? (data[data.length - 1].id + 1) : 1;
    data.push(nuevo);
    writeData(data);
    res.status(201).json({ mensaje: "Paciente agregado", paciente: nuevo });
});

router.delete("/:id", (req, res) => {
    const data = readData();
    const filtrados = data.filter(p => String(p.id) !== String(req.params.id));
    writeData(filtrados);
    res.json({ mensaje: "Paciente eliminado" });
});

module.exports = router;
