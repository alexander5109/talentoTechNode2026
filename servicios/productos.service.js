import {
	getAllProducts,
	getProductById,
	saveProduct,
	updateProduct,
	deleteProduct
} from "../repositorios/productos.repositorio.js";

import { getCategoriaByCodigo } from "../repositorios/categorias.repositorio.js";

import { Producto } from "../modelos/productos.model.js";

const CAMPOS_PERMITIDOS = [
	"nombre",
	"precio",
	"stock",
	"categoriaCodigo"
];

// -------------------------
// VALIDACIONES
// -------------------------

function validarDatos(datos) {
	if (typeof datos.nombre !== "string" || !datos.nombre.trim()) {
		throw new Error("El nombre es obligatorio");
	}

	if (typeof datos.precio !== "number" || datos.precio <= 0) {
		throw new Error("El precio debe ser mayor a cero");
	}

	if (!Number.isInteger(datos.stock) || datos.stock < 0) {
		throw new Error("El stock debe ser un entero no negativo");
	}

	if (
		!Number.isInteger(datos.categoriaCodigo) ||
		datos.categoriaCodigo < 0
	) {
		throw new Error("La categoría debe ser un código entero igual o mayor a cero");
	}
}

function validarCampos(datos) {
	const camposRecibidos = Object.keys(datos);

	if (camposRecibidos.length === 0) {
		throw new Error("No se recibieron datos para modificar");
	}

	const camposInvalidos = camposRecibidos.filter(
		campo => !CAMPOS_PERMITIDOS.includes(campo)
	);

	if (camposInvalidos.length > 0) {
		throw new Error(`Campos no permitidos: ${camposInvalidos.join(", ")}`);
	}
}

async function validarCategoria(categoriaCodigo) {
	const categoria = await getCategoriaByCodigo(categoriaCodigo);

	if (!categoria) {
		throw new Error("La categoría seleccionada no existe");
	}
}

async function validarNombreUnico(nombre, idExcluir = null) {
	const productos = await getAllProducts();

	const existe = productos.some(
		p => p.id !== idExcluir &&
			p.nombre.toLowerCase() === nombre.trim().toLowerCase()
	);

	if (existe) {
		throw new Error("Ya existe otro producto con ese nombre");
	}
}

async function obtenerProducto(id) {
	const producto = await getProductById(id);

	if (!producto) {
		throw new Error("Producto no encontrado");
	}

	return producto;
}

// -------------------------
// SERVICIO
// -------------------------

export const productosService = {

	async obtenerTodos() {
		return await getAllProducts();
	},

	async obtenerPorId(id) {
		return await getProductById(id);
	},

	async crear(datos) {
		validarCampos(datos);
		validarDatos(datos);

		await validarCategoria(datos.categoriaCodigo);
		await validarNombreUnico(datos.nombre);

		const nuevoProducto = new Producto({
			...datos,
			nombre: datos.nombre.trim()
		});

		const id = await saveProduct({ ...nuevoProducto });

		return {
			id,
			...nuevoProducto
		};
	},

	async modificarCompleto(id, datos) {
		validarCampos(datos);

		const producto = await obtenerProducto(id);

		// PUT requiere todos los campos.
		validarDatos(datos);

		await validarCategoria(datos.categoriaCodigo);
		await validarNombreUnico(datos.nombre, producto.id);

		const actualizado = {
			nombre: datos.nombre.trim(),
			precio: datos.precio,
			stock: datos.stock,
			categoriaCodigo: datos.categoriaCodigo
		};

		await updateProduct(id, actualizado);

		return {
			id: producto.id,
			...actualizado
		};
	},

	async modificarParcial(id, datos) {
		validarCampos(datos);

		const producto = await obtenerProducto(id);

		// Construimos el estado final para validar las reglas.
		const actualizado = {
			...producto,
			...datos
		};

		validarDatos(actualizado);

		await validarCategoria(actualizado.categoriaCodigo);
		await validarNombreUnico(actualizado.nombre, producto.id);

		const cambios = {
			...datos,
			...(datos.nombre !== undefined && {
				nombre: datos.nombre.trim()
			})
		};

		await updateProduct(id, cambios);

		return actualizado;
	},

	async eliminar(id) {
		await obtenerProducto(id);
		await deleteProduct(id);
	}

};