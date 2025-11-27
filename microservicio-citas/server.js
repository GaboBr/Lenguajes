const express = require('express');
const app = express();
const port = 3003;

app.get('/', (req, res) => {
    res.send('Microservicio de Citas funcionando');
});

app.listen(port, () => {
    console.log(`Microservicio de Citas escuchando en el puerto ${port}`);
});

