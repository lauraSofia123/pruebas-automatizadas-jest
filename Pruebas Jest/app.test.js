const request = require('supertest');
const app     = require('./app');

// ═══════════════════════════════════════════════════════════
//  GET /productos
// ═══════════════════════════════════════════════════════════
describe('GET /productos', () => {

  test('Debe retornar la lista completa de productos (status 200)', async () => {
    const res = await request(app).get('/productos');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('Cada producto debe tener id, nombre y precio', async () => {
    const res = await request(app).get('/productos');

    res.body.forEach(p => {
      expect(p).toHaveProperty('id');
      expect(p).toHaveProperty('nombre');
      expect(p).toHaveProperty('precio');
    });
  });
});

// ═══════════════════════════════════════════════════════════
//  GET /productos/:id
// ═══════════════════════════════════════════════════════════
describe('GET /productos/:id', () => {

  test('Debe retornar un producto existente (status 200)', async () => {
    const res = await request(app).get('/productos/1');

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('id', 1);
    expect(res.body).toHaveProperty('nombre', 'Laptop');
  });

  test('Debe retornar 404 si el producto no existe', async () => {
    const res = await request(app).get('/productos/9999');

    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});

// ═══════════════════════════════════════════════════════════
//  POST /productos
// ═══════════════════════════════════════════════════════════
describe('POST /productos', () => {

  test('Debe crear un nuevo producto y retornar 201', async () => {
    const nuevoProducto = { nombre: 'Mouse', precio: 45 };

    const res = await request(app)
      .post('/productos')
      .send(nuevoProducto);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.nombre).toBe('Mouse');
    expect(res.body.precio).toBe(45);
  });

  test('Debe retornar 400 si faltan campos requeridos', async () => {
    const res = await request(app)
      .post('/productos')
      .send({ nombre: 'SinPrecio' }); // falta precio

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  test('Debe retornar 400 si el body está vacío', async () => {
    const res = await request(app)
      .post('/productos')
      .send({});

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});

// ═══════════════════════════════════════════════════════════
//  PUT /productos/:id
// ═══════════════════════════════════════════════════════════
describe('PUT /productos/:id', () => {

  test('Debe actualizar un producto existente y retornar 200', async () => {
    const actualizacion = { nombre: 'Laptop Pro', precio: 1500 };

    const res = await request(app)
      .put('/productos/1')
      .send(actualizacion);

    expect(res.statusCode).toBe(200);
    expect(res.body.nombre).toBe('Laptop Pro');
    expect(res.body.precio).toBe(1500);
  });

  test('Debe retornar 404 al actualizar un producto inexistente', async () => {
    const res = await request(app)
      .put('/productos/9999')
      .send({ nombre: 'Fantasma', precio: 0 });

    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  test('Debe retornar 400 si los datos están incompletos', async () => {
    const res = await request(app)
      .put('/productos/2')
      .send({ nombre: 'SoloPrecio' }); // falta precio

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});

// ═══════════════════════════════════════════════════════════
//  DELETE /productos/:id
// ═══════════════════════════════════════════════════════════
describe('DELETE /productos/:id', () => {

  test('Debe eliminar un producto existente y retornar 200', async () => {
    const res = await request(app).delete('/productos/3');

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('mensaje', 'Producto eliminado');
    expect(res.body.producto).toHaveProperty('id', 3);
  });

  test('Debe retornar 404 al eliminar un producto inexistente', async () => {
    const res = await request(app).delete('/productos/9999');

    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});
