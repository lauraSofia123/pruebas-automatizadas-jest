import mongoose from 'mongoose';
import request from 'supertest';
import app from './app.js';
import Producto from './models/producto.js';

describe('Pruebas sobre la API de Productos (CRUD)', () => {
  let productoId;

  // Datos para nuestra prueba
  const productoPrueba = {
    codigo: 99999, // Un código alto para evitar colisiones
    nombre: 'Televisor de Prueba',
    precio: 1200,
    categoria: 'Electrodomestico'
  };

  // Antes de correr las pruebas, asegurémonos de limpiar si quedó basura de una prueba anterior
  beforeAll(async () => {
    // Esperamos un poco a que Mongoose se conecte si es necesario
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/Tienda-ADSO');
    }
    await Producto.deleteMany({ codigo: productoPrueba.codigo });
  });

  // Después de todas las pruebas, borramos el dato de prueba y cerramos la conexión
  afterAll(async () => {
    await Producto.deleteMany({ codigo: productoPrueba.codigo });
    await mongoose.connection.close();
  });

  it('Debería crear un nuevo producto (POST)', async () => {
    const res = await request(app)
      .post('/api/productos')
      .send(productoPrueba);
    
    expect(res.statusCode).toBe(201);
    expect(res.body.nombre).toBe(productoPrueba.nombre);
    expect(res.body.codigo).toBe(productoPrueba.codigo);
    
    // Guardamos el ID para usarlo en las siguientes pruebas de GET, PUT y DELETE
    productoId = res.body._id;
  });

  it('Debería obtener todos los productos (GET)', async () => {
    const res = await request(app).get('/api/productos');
    expect(res.statusCode).toBe(200);
    // Verificamos que devuelva un arreglo (lista)
    expect(Array.isArray(res.body)).toBe(true); 
  });

  it('Debería obtener un producto por su ID (GET /:id)', async () => {
    const res = await request(app).get(`/api/productos/${productoId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.nombre).toBe(productoPrueba.nombre);
  });

  it('Debería actualizar el precio del producto (PUT /:id)', async () => {
    const res = await request(app)
      .put(`/api/productos/${productoId}`)
      .send({ precio: 1500 }); // Actualizamos solo el precio
      
    expect(res.statusCode).toBe(200);
    expect(res.body.mensaje).toBe('Producto Actualizado');
    expect(res.body.producto.precio).toBe(1500);
  });

  it('Debería eliminar el producto (DELETE /:id)', async () => {
    const res = await request(app).delete(`/api/productos/${productoId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.mensaje).toBe('Producto eliminado');
  });
});
