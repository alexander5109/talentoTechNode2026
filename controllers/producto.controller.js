import { productoService } from "../servicios/producto.service.js";

export const productoController = {

	async obtenerTodos(req, res) {
		try {
			const productos = await productoService.obtenerTodos();
			res.json(productos);
		} catch (error) {
			res.status(500).json({ error: error.message });
		}
	},

	async obtenerPorId(req, res) {
		try {
			const producto = await productoService.obtenerPorId(req.params.id);

			if (!producto) {
				return res.status(404).json({
					error: "Producto no encontrado"
				});
			}

			res.json(producto);
		} catch (error) {
			res.status(500).json({ error: error.message });
		}
	},

	async crear(req, res) {
		try {
			const producto = await productoService.crear(req.body);

			res.status(201).json(producto);
		} catch (error) {
			res.status(400).json({ error: error.message });
		}
	},

	async modificarCompleto(req, res) {
		try {
			const producto = await productoService.modificarCompleto(
				req.params.id,
				req.body
			);

			res.json(producto);
		} catch (error) {
			const status = error.message === "Producto no encontrado" ? 404 : 400;

			res.status(status).json({ error: error.message });
		}
	},

	async modificarParcial(req, res) {
		try {
			const producto = await productoService.modificarParcial(
				req.params.id,
				req.body
			);

			res.json(producto);
		} catch (error) {
			const status = error.message === "Producto no encontrado" ? 404 : 400;

			res.status(status).json({ error: error.message });
		}
	},

	async eliminar(req, res) {
		try {
			await productoService.eliminar(req.params.id);

			res.status(204).send();
		} catch (error) {
			const status = error.message === "Producto no encontrado" ? 404 : 400;

			res.status(status).json({ error: error.message });
		}
	}
};