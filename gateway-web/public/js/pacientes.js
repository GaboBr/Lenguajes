const url = "http://localhost:3001/pacientes";

function crearFila(p) {
    return `
        <td>${p.id ?? ''}</td>
        <td>${p.nombre ?? ''}</td>
        <td>${p.edad ?? ''}</td>
        <td>${p.dni ?? ''}</td>
        <td>${p.telefono ?? ''}</td>
    `;
}

function cargarPacientes() {
    fetch(url)
        .then(res => res.json())
        .then(data => {
            const tbody = document.querySelector("#tablaPacientes tbody");
            tbody.innerHTML = "";

            data.forEach(p => {
                const row = document.createElement("tr");
                row.innerHTML = crearFila(p);
                tbody.appendChild(row);
            });
        })
        .catch(err => {
            alert("Error al cargar los pacientes");
            console.error(err);
        });
}

cargarPacientes();

// Inicializar modal de Bootstrap (el script de bootstrap debe cargarse antes de este archivo)
const modalEl = document.getElementById('pacienteModal');
const bsModal = modalEl ? new bootstrap.Modal(modalEl) : null;
const btnNuevo = document.getElementById('btnNuevo');

function limpiarCampos() {
    document.getElementById('id').value = '';
    document.getElementById('nombre').value = '';
    document.getElementById('edad').value = '';
    document.getElementById('dni').value = '';
    document.getElementById('telefono').value = '';
}

if (btnNuevo) btnNuevo.addEventListener('click', () => {
    limpiarCampos();
    if (bsModal) bsModal.show();
});

// limpiar campos cuando el modal se oculta
if (modalEl) {
    modalEl.addEventListener('hidden.bs.modal', () => {
        limpiarCampos();
    });
}

document.getElementById('btnGuardar').addEventListener('click', () => {
    const nombre = document.getElementById('nombre').value;
    const edad = document.getElementById('edad').value;
    const dni = document.getElementById('dni').value;
    const telefono = document.getElementById('telefono').value;

    const payload = { nombre, edad: edad ? Number(edad) : undefined, dni, telefono };

    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(() => {
        if (bsModal) bsModal.hide();
        cargarPacientes();
    })
    .catch(err => {
        console.error(err);
        alert('Error al guardar paciente');
    });
});




