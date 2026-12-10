const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');

async function cargarProductos() {
  const respuesta = await fetch('/productos');
  const productos = await respuesta.json();
  lista.innerHTML = '';
  productos.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.id} - ${p.nombre} (${p.categoria}): $${p.precio}`;

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', async () => {
      await fetch(`/productos/${p.id}`, {
        method: 'DELETE'
      });
      cargarProductos();
    });

    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
}

formulario.addEventListener('submit', async (e) => {
  e.preventDefault();
  const respuesta = await fetch('/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre: document.getElementById('nombre').value,
      precio: document.getElementById('precio').value,
      categoria: document.getElementById('categoria').value
    })
  });
  if (!respuesta.ok) {
    const data = await respuesta.json();
    alert(data.error);
    return;
  }
  formulario.reset();
  cargarProductos();
});

cargarProductos();
