const express = require('express');
const app = express();
const port = 3002;

app.get('/', (req, res) => {
    res.send('Microservicio de Medicos funcinando');
})

app.listen(port, () => {
    console.log(`Microservicio de Medicos escuchando en el puerto ${port}`);
});

