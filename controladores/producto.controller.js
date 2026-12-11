
import { productoService } from "../servicios/producto.service.js";

export const productoController = {

	obtenerTodos(req, res) {
		res.json(productoService.obtenerTodos());
	},

	obtenerPorId(req, res) {
		const producto = productoService.obtenerPorId(req.params.id);

		if (!producto) {
			return res.status(404).json({
				error: "Producto no encontrado"
			});
		}

		res.json(producto);
	},

	crear(req, res) {
		try {
			const producto = productoService.crear(req.body);

			res.status(201).json(producto);
		} catch (error) {
			res.status(400).json({ error: error.message });
		}
	},

	modificarCompleto(req, res) {
		try {
			const producto = productoService.modificarCompleto(
				req.params.id,
				req.body
			);

			res.json(producto);
		} catch (error) {
			const status = error.message === "Producto no encontrado" ? 404 : 400;

			res.status(status).json({ error: error.message });
		}
	},

	modificarParcial(req, res) {
		try {
			const producto = productoService.modificarParcial(
				req.params.id,
				req.body
			);

			res.json(producto);
		} catch (error) {
			const status = error.message === "Producto no encontrado" ? 404 : 400;

			res.status(status).json({ error: error.message });
		}
	}
};
