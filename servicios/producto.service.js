
import { productos } from "../data/productos.js";
import { Producto } from "../modelos/producto.model.js";



const CAMPOS_PERMITIDOS = ["nombre", "precio", "stock", "categoria"];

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

	if (typeof datos.categoria !== "string" || !datos.categoria.trim()) {
		throw new Error("La categoría es obligatoria");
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

function validarNombreUnico(nombre, idExcluir = null) {
	const existe = productos.some(
		p => p.id !== idExcluir &&
			p.nombre.toLowerCase() === nombre.trim().toLowerCase()
	);

	if (existe) {
		throw new Error("Ya existe otro producto con ese nombre");
	}
}

function obtenerProducto(id) {
	const producto = productos.find(p => p.id === Number(id));

	if (!producto) {
		throw new Error("Producto no encontrado");
	}

	return producto;
}

export const productoService = {

	obtenerTodos() {
		return productos;
	},

	obtenerPorId(id) {
		return productos.find(p => p.id === Number(id));
	},

	crear(datos) {
		validarCampos(datos);

		validarDatos(datos);
		validarNombreUnico(datos.nombre);

		const id = Math.max(0, ...productos.map(p => p.id)) + 1;

		const nuevoProducto = new Producto({
			...datos,
			nombre: datos.nombre.trim(),
			categoria: datos.categoria.trim(),
			id
		});

		productos.push(nuevoProducto);

		return nuevoProducto;
	},

	modificarCompleto(id, datos) {
		validarCampos(datos);

		const producto = obtenerProducto(id);

		// PUT requiere todos los campos
		validarDatos(datos);
		validarNombreUnico(datos.nombre, producto.id);

		Object.assign(producto, datos, {
			id: producto.id,
			nombre: datos.nombre.trim(),
			categoria: datos.categoria.trim()
		});

		return producto;
	},

	modificarParcial(id, datos) {
		validarCampos(datos);

		const producto = obtenerProducto(id);

		// Construimos el estado final para validar las reglas
		const actualizado = {
			...producto,
			...datos
		};

		validarDatos(actualizado);
		validarNombreUnico(actualizado.nombre, producto.id);

		Object.assign(producto, actualizado, {
			id: producto.id,
			nombre: actualizado.nombre.trim(),
			categoria: actualizado.categoria.trim()
		});

		return producto;
	}
};
