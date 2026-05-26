const express = require('express');
const app = express();

app.use(express.json());

// Base de datos en memoria (simulada)
let productos = [
  { id: 1, nombre: 'Laptop',   precio: 1200 },
  { id: 2, nombre: 'Monitor',  precio: 300  },
  { id: 3, nombre: 'Teclado',  precio: 75   },
];
let nextId = 4;

// ─────────────────────────────────────────
//  GET /productos  → Listar todos
// ─────────────────────────────────────────
app.get('/productos', (req, res) => {
  res.status(200).json(productos);
});

// ─────────────────────────────────────────
//  GET /productos/:id  → Obtener uno
// ─────────────────────────────────────────
app.get('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === parseInt(req.params.id));
  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.status(200).json(producto);
});

// ─────────────────────────────────────────
//  POST /productos  → Crear
// ─────────────────────────────────────────
app.post('/productos', (req, res) => {
  const { nombre, precio } = req.body;

  if (!nombre || precio === undefined) {
    return res.status(400).json({ error: 'nombre y precio son requeridos' });
  }

  const nuevo = { id: nextId++, nombre, precio };
  productos.push(nuevo);
  res.status(201).json(nuevo);
});

// ─────────────────────────────────────────
//  PUT /productos/:id  → Actualizar
// ─────────────────────────────────────────
app.put('/productos/:id', (req, res) => {
  const index = productos.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  const { nombre, precio } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ error: 'nombre y precio son requeridos' });
  }

  productos[index] = { ...productos[index], nombre, precio };
  res.status(200).json(productos[index]);
});

// ─────────────────────────────────────────
//  DELETE /productos/:id  → Eliminar
// ─────────────────────────────────────────
app.delete('/productos/:id', (req, res) => {
  const index = productos.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  const eliminado = productos.splice(index, 1)[0];
  res.status(200).json({ mensaje: 'Producto eliminado', producto: eliminado });
});

module.exports = app;
