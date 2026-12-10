import express from "express";
import { readFile } from "node:fs/promises";
import cors from "cors";
import bodyParser from "body-parser";





// ----------------------------------------------------//
// -------------------primer version----------------------//
// ----------------------------------------------------//


async function leerDatosGlobales(ruta) {
	const contenido = await readFile(ruta, "utf8");
	return JSON.parse(contenido);
}


async function fetchearDatosGlobales(ruta) {
	const respuesta = await fetch(ruta);
	if (!respuesta.ok) {
		throw new Error(`Error al obtener los datos: ${respuesta.status} ${respuesta.statusText}`);
	}
	return await respuesta.json();
}

function obtenerId(recurso) {
	const partes = recurso.split("/");
	return {
		nombre: partes[0],
		id: partes[1] ? Number(partes[1]) : null,
	};
}
async function main() {
	const argumentos = process.argv.slice(2);
	const metodo = argumentos[0]?.toUpperCase();
	const recursoArgumento = argumentos[1];

	if (!new Set(["GET", "POST", "DELETE"]).has(metodo)) {
		throw new Error(`Método actualmente no permitido: ${metodo}`);
	}

	if (!recursoArgumento) {
		throw new Error("Debe indicar un recurso.");
	}
	const recurso = obtenerId(recursoArgumento);
	const recursoDatos = DATOS[recurso.nombre] || await fetchearDatosGlobales(`https://fakestoreapi.com/${recursoArgumento}`); //trucazo, trabajo una api de lo que verdaderamente me interesa  y si me mandan "products", ahi si consumo la api berreta de fakestoreapi 

	if (!recursoDatos) {
		throw new Error(`Recurso desconocido: ${recurso.nombre}`);
	}

	switch (metodo) {
		case "GET":
			if (recurso.id === null) {
				console.log(recursoDatos);
				break;
			}
			const entidad = recursoDatos.find(entidad => entidad.id === recurso.id);
			if (!entidad) {
				throw new Error(`No existe el ${recursoArgumento} con id ${recurso.id}.`);
			}
			console.log(entidad);
			break;


		case "POST":
			const campos = argumentos.slice(2);

			if (campos.length === 0) {
				throw new Error(`Para crear un ${recursoArgumento} debe indicar al menos un campo.`);
			}

			const nuevoRecurso = Object.fromEntries(
				campos.map(campo => {
					const [clave, ...valor] = campo.split(":");
					if (!clave || valor.length === 0) {
						throw new Error(`Formato inválido: "${campo}". Se espera clave:valor.`);
					}
					return [clave, valor.join(":")];
				})
			);

			const ids = recursoDatos.map(recurso => recurso.id);
			const nuevoId = Math.max(...ids) + 1;

			const nuevoRegistro = {
				id: nuevoId,
				...nuevoRecurso,
			};

			recursoDatos.push(nuevoRegistro);

			console.log(`${recursoArgumento} creado:`);
			console.log(nuevoRegistro);
			break;

		case "DELETE":
			if (recurso.id === null) {
				throw new Error(`Debe indicar el id del ${recursoArgumento} a eliminar.`);
			}
			const indice = recursoDatos.findIndex(medico => medico.id === recurso.id);
			if (indice === -1) {
				throw new Error(`No existe el ${recursoArgumento} con id ${recurso.id}.`);
			}
			const eliminado = recursoDatos.splice(indice, 1)[0];
			console.log(`${recursoArgumento} eliminado: `);
			console.log(eliminado);
			break;
	}
}

// main().catch(error => {
// 	console.error(error);
// 	console.error("\nCausa:", error.cause);
// 	process.exit(1);
// });





// ----------------------------------------------------//
// -------------------------Datos----------------------//
// ----------------------------------------------------//


const DATOS = await leerDatosGlobales("./data/datos.json");


// ----------------------------------------------------//
// -------------------------api----------------------//
// ----------------------------------------------------//


const app = express();
const PORT = 3000;

// middlewares basicos
app.use(cors({
	origin: '*',
	methods: ['GET', 'POST', 'PUT', 'DELETE'],
	allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(bodyParser.json());

// endpoints GET
app.get("/", (req, res) => {
	res.send("Hola mundo. Altos middlewares")
});

app.get("/medicos", (req, res) => {
	res.json(DATOS.medicos)
});

app.delete("/medicos/id", (req, res) => {
	const id = req.params.id;
	DATOS.medicos.delete(medico => medico.id == id)
	res.send(`Recurso con id ${id} eliminado`)
});


app.get("/medicos/:id", (req, res, next) => {
	const id = req.params.id;
	const recurso = DATOS.medicos.find((medico) => medico.id == id)
	if (recurso != null) {
		res.json(recurso)
	} else {
		next();
	}
});


// Middleware para manejar errores 
app.use((req, res, next) => {
	res.status(404).send('Recurso no encontrado o ruta inválida');
});




// ----------------------------------------------------//
// -------------------------ENDPOINTS----------------------//
// ----------------------------------------------------//

app.listen(PORT, () => {
	console.log(`Servidor corriendo en http://localhost:${PORT}`)
})



