const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const servicios = require('./servicios.json');
const { log } = require('console');

const procesos = {};

function iniciarServicio(servicio) {
    const logPath = path.join(__dirname, "logs", `${servicio.name}.log`);
    const logStream = fs.createWriteStream(logPath, { flags: 'a' });

    console.log(`Iniciando ${servicio.name} en el puerto ${servicio.port}...`);

    const proceso = spawn('node', [servicio.path, servicio.port]);

    procesos[servicio.name] = proceso;

    proceso.stdout.on('data', data => {
        console.log(`[${servicio.name}] ${data}`);
        logStream.write(data);
    });

    proceso.stderr.on('data', data => {
        console.error(`[${servicio.name}] ERROR: ${data}`);
        logStream.write(`[Error] ${data}`);
    });

    proceso.on('close', code => {
        console.log(`[${servicio.name}] se detuvo (Codigo: ${code}). Reiniciando...`);
        setTimeout(() => iniciarServicio(servicio), 2000);
    });

    
}

function iniciarTodos() {
    console.log("Iniciando orquestador de servicios...\n");

    servicios.forEach(servicio => {
        iniciarServicio(servicio);
    });
}

iniciarTodos();