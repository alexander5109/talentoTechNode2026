
import { categoriaService } from "../servicios/categoria.service.js";

export const categoriaController = {

	obtenerTodos(req, res) {
		res.json(categoriaService.obtenerTodos());
	},

	obtenerPorId(req, res) {
		const categoria = categoriaService.obtenerPorId(req.params.id);

		if (!categoria) {
			return res.status(404).json({
				error: "categoria no encontrado"
			});
		}

		res.json(categoria);
	},

	crear(req, res) {
		try {
			const categoria = categoriaService.crear(req.body);

			res.status(201).json(categoria);
		} catch (error) {
			res.status(400).json({ error: error.message });
		}
	},

	modificarCompleto(req, res) {
		try {
			const categoria = categoriaService.modificarCompleto(
				req.params.id,
				req.body
			);

			res.json(categoria);
		} catch (error) {
			const status = error.message === "categoria no encontrado" ? 404 : 400;

			res.status(status).json({ error: error.message });
		}
	},

	modificarParcial(req, res) {
		try {
			const categoria = categoriaService.modificarParcial(
				req.params.id,
				req.body
			);

			res.json(categoria);
		} catch (error) {
			const status = error.message === "categoria no encontrado" ? 404 : 400;

			res.status(status).json({ error: error.message });
		}
	}
};
