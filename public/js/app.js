async function cargar() {
    const res = await fetch('/items');
    const data = await res.json();
    mostrar(data);
}

function mostrar(data) {
    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    data.forEach(u => {
        lista.innerHTML += `
        <li class="list-group-item d-flex justify-content-between">
            <div>
                <b>${u.nombre}</b><br>${u.descripcion || ''}
            </div>

            <div>
                <button onclick="editar(${u.id})" class="btn btn-warning btn-sm">✏️</button>
                <button onclick="eliminar(${u.id})" class="btn btn-danger btn-sm">❌</button>
            </div>
        </li>`;
    });
}

async function crear() {
    const nombre = document.getElementById('nombre').value;
    const descripcion = document.getElementById('descripcion').value;

    await fetch('/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, descripcion })
    });

    alert("Usuario creado");
    cargar();
}

async function eliminar(id) {
    if (!confirm("¿Eliminar usuario?")) return;

    await fetch('/items/' + id, { method: 'DELETE' });
    cargar();
}

async function editar(id) {
    const nombre = prompt("Nuevo nombre:");
    const descripcion = prompt("Nueva descripción:");

    await fetch('/items/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, descripcion })
    });

    cargar();
}

async function filtrar() {
    const texto = document.getElementById('buscar').value;
    const res = await fetch('/filter?nombre=' + texto);
    const data = await res.json();
    mostrar(data);
}

cargar();