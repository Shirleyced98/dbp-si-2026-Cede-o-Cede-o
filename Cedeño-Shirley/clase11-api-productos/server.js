const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

let productos = [
  { id: 1, nombre: 'Laptop', precio: 850, categoria: 'Computadoras' },
  { id: 2, nombre: 'Mouse', precio: 15, categoria: 'Periféricos' },
  { id: 3, nombre: 'Teclado', precio: 25, categoria: 'Periféricos' }
];
let siguienteId = 4;

// Parte 2: Rutas GET (leer información)
app.get('/productos', (req, res) => {
  res.json(productos);
});

app.get('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto) {
    return res.status(404)
      .json({ error: 'Producto no encontrado' });
  }
  res.json(producto);
});

// Búsqueda por nombre
app.get('/buscar', (req, res) => {
  const { nombre } = req.query;
  if (!nombre) {
    return res.status(400).json({ error: 'Debe enviar el parámetro nombre' });
  }
  const filtrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(nombre.toLowerCase())
  );
  res.json(filtrados);
});

// Parte 3: Ruta POST (crear un producto)
app.post('/productos', (req, res) => {
  const { nombre, precio, categoria } = req.body;
  if (!nombre || precio === undefined || !categoria) {
    return res.status(400).json({
      error: 'Nombre, precio y categoría son obligatorios'
    });
  }
  if (typeof precio !== 'number' && isNaN(Number(precio)) || Number(precio) < 0 || String(precio).trim() === '') {
    return res.status(400).json({
      error: 'El precio debe ser un número válido y no negativo'
    });
  }
  const nuevo = {
    id: siguienteId++,
    nombre,
    precio: Number(precio),
    categoria
  };
  productos.push(nuevo);
  res.status(201).json(nuevo);
});

// Parte 4: Rutas PUT y DELETE
app.put('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto) {
    return res.status(404)
      .json({ error: 'Producto no encontrado' });
  }
  const { nombre, precio, categoria } = req.body;
  if (precio !== undefined) {
    if (isNaN(Number(precio)) || Number(precio) < 0 || String(precio).trim() === '') {
      return res.status(400).json({
        error: 'El precio debe ser un número válido y no negativo'
      });
    }
    producto.precio = Number(precio);
  }
  if (nombre !== undefined) producto.nombre = nombre;
  if (categoria !== undefined) producto.categoria = categoria;
  res.json(producto);
});

app.delete('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const existe = productos.some(p => p.id === id);
  if (!existe) {
    return res.status(404)
      .json({ error: 'Producto no encontrado' });
  }
  productos = productos.filter(p => p.id !== id);
  res.json({ mensaje: 'Producto eliminado' });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
