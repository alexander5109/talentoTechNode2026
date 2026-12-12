import { categorias } from "../datos_iniciales/categorias.js";
import { Categoria } from "../modelos/categoria.model.js";

function validarDatos(datos) {
	if (typeof datos.nombre !== "string" || !datos.nombre.trim()) {
		throw new Error("El nombre de la categoría es obligatorio");
	}
}

function validarCampos(datos) {
	const camposPermitidos = ["nombre"];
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
}

function validarNombreUnico(nombre, idExcluir = null) {
	const existe = categorias.some(
		c => c.id !== idExcluir &&
			c.nombre.toLowerCase() === nombre.trim().toLowerCase()
	);

	if (existe) {
		throw new Error("Ya existe otra categoría con ese nombre");
	}
}

function obtenerCategoria(id) {
	const categoria = categorias.find(c => c.id === Number(id));

	if (!categoria) {
		throw new Error("Categoría no encontrada");
	}

	return categoria;
}

export const categoriaService = {

	obtenerTodos() {
		return categorias;
	},

	obtenerPorId(id) {
		return categorias.find(c => c.id === Number(id));
	},

	crear(datos) {
		validarCampos(datos);
		validarDatos(datos);
		validarNombreUnico(datos.nombre);

		const id = Math.max(0, ...categorias.map(c => c.id)) + 1;

		const nuevaCategoria = new Categoria({
			id,
			nombre: datos.nombre.trim()
		});

		categorias.push(nuevaCategoria);

		return nuevaCategoria;
	},

	modificarCompleto(id, datos) {
		validarCampos(datos);

		const categoria = obtenerCategoria(id);

		// PUT requiere todos los campos.
		validarDatos(datos);
		validarNombreUnico(datos.nombre, categoria.id);

		Object.assign(categoria, {
			nombre: datos.nombre.trim()
		});

		return categoria;
	},

	modificarParcial(id, datos) {
		validarCampos(datos);

		const categoria = obtenerCategoria(id);

		const actualizado = {
			...categoria,
			...datos
		};

		validarDatos(actualizado);
		validarNombreUnico(actualizado.nombre, categoria.id);

		Object.assign(categoria, {
			nombre: actualizado.nombre.trim()
		});

		return categoria;
	}
};