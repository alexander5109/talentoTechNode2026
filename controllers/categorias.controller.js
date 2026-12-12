import { categoriaService } from "../servicios/categorias.service.js";

export const categoriasController = {

	async obtenerTodos(req, res) {
		try {
			const categorias = await categoriaService.obtenerTodos();
			res.json(categorias);
		} catch (error) {
			res.status(500).json({ error: error.message });
		}
	},

	async obtenerPorId(req, res) {
		try {
			const categoria = await categoriaService.obtenerPorId(req.params.id);

			if (!categoria) {
				return res.status(404).json({
					error: "Categoría no encontrada"
				});
			}

			res.json(categoria);
		} catch (error) {
			res.status(500).json({ error: error.message });
		}
	},

	async obtenerPorCodigo(req, res) {
		try {
			const categoria = await categoriaService.obtenerPorCodigo(
				Number(req.params.codigo)
			);

			if (!categoria) {
				return res.status(404).json({
					error: "Categoría no encontrada"
				});
			}

			res.json(categoria);
		} catch (error) {
			res.status(500).json({ error: error.message });
		}
	},

	async crear(req, res) {
		try {
			const categoria = await categoriaService.crear(req.body);

			res.status(201).json(categoria);
		} catch (error) {
			res.status(400).json({ error: error.message });
		}
	},

	async modificarCompleto(req, res) {
		try {
			const categoria = await categoriaService.modificarCompleto(
				req.params.id,
				req.body
			);

			res.json(categoria);
		} catch (error) {
			const status = error.message === "Categoría no encontrada" ? 404 : 400;

			res.status(status).json({ error: error.message });
		}
	},

	async modificarParcial(req, res) {
		try {
			const categoria = await categoriaService.modificarParcial(
				req.params.id,
				req.body
			);

			res.json(categoria);
		} catch (error) {
			const status = error.message === "Categoría no encontrada" ? 404 : 400;

			res.status(status).json({ error: error.message });
		}
	},

	async eliminar(req, res) {
		try {
			await categoriaService.eliminar(req.params.id);

			res.status(204).send();
		} catch (error) {
			const status = error.message === "Categoría no encontrada" ? 404 : 400;

			res.status(status).json({ error: error.message });
		}
	}
};