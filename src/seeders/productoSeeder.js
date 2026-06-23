import Producto from '../models/Producto.js';
import CategoriaProducto from '../models/CategoriaProducto.js';

export default {
  up: async () => {
    const productos = [
      {
        nombre: 'Body de Algodón Oso',
        descripcion: 'Body manga larga 100% algodón hipoalergénico para recién nacidos.',
        imagen: 'https://ejemplo.com',
        precio: 4500.00,
        stock: 25,
        categoria: 'bebe'
      }
    ];
    console.log('Verificando e insertando productos...');
    for (const prod of productos) {
      const cat = await CategoriaProducto.findOne({ where: { nombre: prod.categoria } });
      await Producto.findOrCreate({
        where: { nombre: prod.nombre },
        defaults: {
          descripcion: prod.descripcion,
          imagen: prod.imagen,
          precio: prod.precio,
          stock: prod.stock,
          id_categoria: cat.id_categoria
        }
      });
    }
  },
  down: async () => {
    await Producto.destroy({ where: {}, truncate: true });
  }
};