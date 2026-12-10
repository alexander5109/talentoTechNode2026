import express from "express";
const router = express.Router();


router.get("", (req, res) => {
	res.json(DATOS.productos);
});

router.get("/:id", (req, res, next) => {
	const id = req.params.id;
	const recurso = DATOS.productos.find(producto => producto.id == id);
	if (recurso) {
		res.status(200).json(recurso);
	} else {
		next();
	}
});

router.post("", (req, res) => {
	const nuevoProducto = {
		id: DATOS.productos.length > 0
			? Math.max(...DATOS.productos.map(m => m.id)) + 1
			: 1,
		...req.body
	};
	nuevoProducto.id = DATOS.productos.length > 0
		? Math.max(...DATOS.productos.map(m => m.id)) + 1
		: 1;
	DATOS.productos.push(nuevoProducto);

	res.status(201).json(nuevoProducto);
});

router.put("/:id", (req, res, next) => {
	const id = req.params.id;
	const indice = DATOS.productos.findIndex(producto => producto.id == id);

	if (indice !== -1) {
		DATOS.productos[indice] = {
			...req.body,
			id: DATOS.productos[indice].id
		};

		res.json(DATOS.productos[indice]);
	} else {
		next();
	}
});


router.delete("/:id", (req, res, next) => {
	const id = req.params.id;
	const indice = DATOS.productos.findIndex(producto => producto.id == id);

	if (indice !== -1) {
		const eliminado = DATOS.productos.splice(indice, 1)[0];

		res.json({
			mensaje: "Médico eliminado correctamente",
			recurso: eliminado
		});
	} else {
		next();
	}
});



router.patch("/:id", (req, res, next) => {
	const id = req.params.id;
	const recursoViejo = DATOS.productos.find(producto => producto.id == id);

	if (recursoViejo) {
		const newRecurso = Object.assign(recursoViejo, {
			...req.body,
			id: recursoViejo.id
		})
		res.json(newRecurso);
	} else {
		next();
	}
});

export default router;
