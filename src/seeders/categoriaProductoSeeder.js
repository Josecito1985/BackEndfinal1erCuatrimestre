import CategoriaProducto from '../models/CategoriaProducto.js';

export default {
  up: async () => {
    const categorias = [
      { nombre: 'bebe' },
      { nombre: 'niño' }
    ];
    console.log('Verificando e insertando categorías...');
    for (const cat of categorias) {
      await CategoriaProducto.findOrCreate({
        where: { nombre: cat.nombre },
        defaults: { nombre: cat.nombre }
      });
    }
  },
  down: async () => {
    await CategoriaProducto.destroy({ where: {}, truncate: true });
  }
};