import { Router } from "express"
import { 
    obtenerCategorias, 
    obtenerCategoriaPorId, 
    crearCategoria, 
    actualizarCategoria, 
    eliminarCategoria 
} from "../controllers/categoriaProductoController.js" 

export const CategoriaProductoRouteo = Router()

CategoriaProductoRouteo.get('/', obtenerCategorias)
CategoriaProductoRouteo.get('/:id', obtenerCategoriaPorId)
CategoriaProductoRouteo.post('/', crearCategoria)
CategoriaProductoRouteo.put('/:id', actualizarCategoria)
CategoriaProductoRouteo.delete('/:id', eliminarCategoria)