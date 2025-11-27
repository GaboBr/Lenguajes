const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));


app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Servir la vista de pacientes desde el gateway para que la UI consuma el microservicio
app.get('/pacientes', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'pacientes.html'));
});

app.listen(port, () => {
    console.log(`Gateway corriendo en http://localhost:${port}`);
});

