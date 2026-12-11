import { productos } from "../data/productos.js";
import { Producto } from "../models/producto.model.js";

export const productoService = {

	obtenerTodos() {
		return productos;
	},

	obtenerPorId(id) {
		return productos.find(p => p.id === Number(id));
	},

	crear(datos) {

		// Validaciones
		if (!datos.nombre?.trim()) {
			throw new Error("El nombre es obligatorio");
		}

		if (typeof datos.precio !== "number" || datos.precio <= 0) {
			throw new Error("El precio debe ser mayor a cero");
		}

		if (!Number.isInteger(datos.stock) || datos.stock < 0) {
			throw new Error("El stock debe ser un entero no negativo");
		}

		const nombreExiste = productos.some(
			p => p.nombre.toLowerCase() === datos.nombre.trim().toLowerCase()
		);

		if (nombreExiste) {
			throw new Error("Ya existe un producto con ese nombre");
		}

		const id = Math.max(0, ...productos.map(p => p.id)) + 1;

		const nuevoProducto = new Producto({
			...datos,
			nombre: datos.nombre.trim(),
			id
		});

		productos.push(nuevoProducto);

		return nuevoProducto;
	},

	modificar(id, datos) {

		const producto = this.obtenerPorId(id);

		if (!producto) {
			throw new Error("Producto no encontrado");
		}

		// No permitimos modificar el ID
		const { id: ignored, ...campos } = datos;

		const nombre = campos.nombre ?? producto.nombre;
		const precio = campos.precio ?? producto.precio;
		const stock = campos.stock ?? producto.stock;

		if (typeof nombre !== "string" || !nombre.trim()) {
			throw new Error("El nombre no puede estar vacío");
		}

		if (typeof precio !== "number" || precio <= 0) {
			throw new Error("El precio debe ser mayor a cero");
		}

		if (!Number.isInteger(stock) || stock < 0) {
			throw new Error("El stock debe ser un entero no negativo");
		}

		const nombreExiste = productos.some(
			p => p.id !== producto.id &&
				p.nombre.toLowerCase() === nombre.trim().toLowerCase()
		);

		if (nombreExiste) {
			throw new Error("Ya existe otro producto con ese nombre");
		}

		Object.assign(producto, campos, {
			nombre: nombre.trim(),
			id: producto.id
		});

		return producto;
	}
};