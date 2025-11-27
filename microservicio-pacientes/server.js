const express = require('express');
const app = express();
const port = 3001;
const pacientesRoutes = require("./routes/pacientesRoutes");

app.use(express.json());

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    if (req.method === 'OPTIONS') return res.sendStatus(200);
    next();
});

app.use("/pacientes", pacientesRoutes);

app.get('/', (req, res) => {
    res.json({
        servicio: 'microservicio-pacientes',
        descripcion: 'API para gestionar pacientes',
        endpoints: ['/pacientes', '/pacientes/:id']
    });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(port, () => {
    console.log(`Microservicio de Pacientes escuchando en el puerto ${port}`);
});
