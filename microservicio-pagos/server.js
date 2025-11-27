const express = require('express');
const app = express();
const port = 3004;

app.get('/', (req, res) => {
    res.send('Microservicio de Pagos funcinando');
})

app.listen(port, () => {
    console.log(`Microservicio de Pagos escuchando en el puerto ${port}`);
});

