const express = require('express');
const app = express();
const port = 3005;

app.get('/', (req, res) => {
    res.send('Microservicio de Notificaciones funcinando');
})

app.listen(port, () => {
    console.log(`Microservicio de Notificaciones escuchando en el puerto ${port}`);
});

