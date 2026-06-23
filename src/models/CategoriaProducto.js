import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

const CategoriaProducto = sequelize.define('CategoriaProducto', {
  id_categoria: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  }
})

export default CategoriaProducto