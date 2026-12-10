import express from "express";
const router = express.Router();



router.get("", (req, res) => {
	res.json(DATOS.medicos);
});

router.get("/:id", (req, res, next) => {
	const id = req.params.id;
	const recurso = DATOS.medicos.find(medico => medico.id == id);
	if (recurso) {
		res.status(200).json(recurso);
	} else {
		next();
	}
});

router.post("", (req, res) => {
	const nuevoMedico = {
		id: DATOS.medicos.length > 0
			? Math.max(...DATOS.medicos.map(m => m.id)) + 1
			: 1,
		...req.body
	};
	nuevoMedico.id = DATOS.medicos.length > 0
		? Math.max(...DATOS.medicos.map(m => m.id)) + 1
		: 1;
	DATOS.medicos.push(nuevoMedico);

	res.status(201).json(nuevoMedico);
});

router.put("/:id", (req, res, next) => {
	const id = req.params.id;
	const indice = DATOS.medicos.findIndex(medico => medico.id == id);

	if (indice !== -1) {
		DATOS.medicos[indice] = {
			...req.body,
			id: DATOS.medicos[indice].id
		};

		res.json(DATOS.medicos[indice]);
	} else {
		next();
	}
});


router.delete("/:id", (req, res, next) => {
	const id = req.params.id;
	const indice = DATOS.medicos.findIndex(medico => medico.id == id);

	if (indice !== -1) {
		const eliminado = DATOS.medicos.splice(indice, 1)[0];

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
	const recursoViejo = DATOS.medicos.find(medico => medico.id == id);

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
