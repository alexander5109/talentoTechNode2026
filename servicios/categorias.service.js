import {
	getAllCategories,
	getCategoriaById,
	getCategoriaByCodigo,
	saveCategoria,
	updateCategoria,
	deleteCategoria
} from "../repositorios/categorias.repositorio.js";

import { getAllProducts } from "../repositorios/productos.repositorio.js";
import { Categoria } from "../modelos/categorias.model.js";


function validarDatos(datos) {
	if (
		typeof datos.codigo !== "number" ||
		!Number.isInteger(datos.codigo) ||
		datos.codigo < 0
	) {
		throw new Error("El código debe ser un número entero igual o mayor a cero");
	}

	if (typeof datos.nombre !== "string" || !datos.nombre.trim()) {
		throw new Error("El nombre de la categoría es obligatorio");
	}
}


function validarCampos(datos, esCrear = false) {
	const camposPermitidos = ["codigo", "nombre"];
	const camposRecibidos = Object.keys(datos);

	if (camposRecibidos.length === 0) {
		throw new Error("No se recibieron datos para modificar");
	}

	const camposInvalidos = camposRecibidos.filter(
		campo => !camposPermitidos.includes(campo)
	);

	if (camposInvalidos.length > 0) {
		throw new Error(`Campos no permitidos: ${camposInvalidos.join(", ")}`);
	}

	if (!esCrear && camposRecibidos.includes("codigo")) {
		throw new Error("El código de la categoría no puede modificarse");
	}
}


async function validarNombreUnico(nombre, idExcluir = null) {
	const categorias = await getAllCategories();

	const existe = categorias.some(
		c => c.id !== idExcluir &&
			c.nombre.toLowerCase() === nombre.trim().toLowerCase()
	);

	if (existe) {
		throw new Error("Ya existe otra categoría con ese nombre");
	}
}


async function validarCodigoUnico(codigo) {
	const existe = await getCategoriaByCodigo(codigo);

	if (existe) {
		throw new Error("Ya existe una categoría con ese código");
	}
}


async function obtenerCategoria(id) {
	const categoria = await getCategoriaById(id);

	if (!categoria) {
		throw new Error("Categoría no encontrada");
	}

	return categoria;
}


export const categoriaService = {

	async obtenerTodos() {
		return await getAllCategories();
	},


	async obtenerPorId(id) {
		return await getCategoriaById(id);
	},


	async obtenerPorCodigo(codigo) {
		return await getCategoriaByCodigo(codigo);
	},

	async crear(datos) {
		validarCampos(datos, true);
		validarDatos(datos);

		await validarNombreUnico(datos.nombre);
		await validarCodigoUnico(datos.codigo);

		const nuevaCategoria = new Categoria({
			codigo: datos.codigo,
			nombre: datos.nombre.trim()
		});

		const id = await saveCategoria({
			...nuevaCategoria
		});

		return {
			id,
			...nuevaCategoria
		};
	},


	async modificarCompleto(id, datos) {
		validarCampos(datos);

		const categoria = await obtenerCategoria(id);

		const actualizado = {
			...categoria,
			...datos
		};

		validarDatos(actualizado);
		await validarNombreUnico(actualizado.nombre, categoria.id);

		const datosActualizados = {
			nombre: actualizado.nombre.trim()
		};

		await updateCategoria(id, datosActualizados);

		return {
			...categoria,
			...datosActualizados
		};
	},


	async modificarParcial(id, datos) {
		validarCampos(datos);

		const categoria = await obtenerCategoria(id);

		const actualizado = {
			...categoria,
			...datos
		};

		validarDatos(actualizado);
		await validarNombreUnico(actualizado.nombre, categoria.id);

		const datosActualizados = {
			nombre: actualizado.nombre.trim()
		};

		await updateCategoria(id, datosActualizados);

		return {
			...categoria,
			...datosActualizados
		};
	},


	async eliminar(id) {
		const categoria = await obtenerCategoria(id);
		const productos = await getAllProducts();
		const tieneProductos = productos.some(
			producto => producto.categoriaCodigo === categoria.codigo
		);

		if (tieneProductos) {
			throw new Error("No se puede eliminar una categoría que tiene productos asociados");
		}

		await deleteCategoria(id);
	}
};