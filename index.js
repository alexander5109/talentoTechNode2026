import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import productosRouter from "./rutas/productos.rutas.js";
import dotenv from "dotenv";


// ----------------------------------------------------//
// -------------------primer version----------------------//
// ----------------------------------------------------//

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
app.use("/productos", productosRouter);
// Middleware para manejar errores 
app.use((req, res, next) => {
	res.status(404).send('Recurso no encontrado o ruta inválida');
});
app.listen(PORT, () => {
	console.log(`Servidor corriendo en http://localhost:${PORT}`)
})



