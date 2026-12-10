import express from "express";
import { readFile } from "node:fs/promises";
import cors from "cors";
import bodyParser from "body-parser";

import medicosRouter from "./rutas/medicos.rutas.js";
import productosRouter from "./rutas/productos.rutas.js";

import dotenv from "dotenv";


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

// -------------------------Config----------------------//
dotenv.config();
const PORT = 3000;

// -------------------------Datos----------------------//
const DATOS = await leerDatosGlobales("./data/datos.json");

// -------------------------Endpoints----------------------//
const app = express();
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
app.use("/medicos", medicosRouter);
app.use("/productos", productosRouter);
// Middleware para manejar errores 
app.use((req, res, next) => {
	res.status(404).send('Recurso no encontrado o ruta inválida');
});
app.listen(PORT, () => {
	console.log(`Servidor corriendo en http://localhost:${PORT}`)
})



