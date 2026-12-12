import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import productosRouter from "./rutas/productos.rutas.js";
import categoriasRouter from "./rutas/categorias.rutas.js";
import authRouter from './rutas/auth.rutas.js';

const PORT = 3000;
const app = express();

app.use(cors({
	origin: "*",
	methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
	allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(bodyParser.json());

app.get("/", (req, res) => {
	res.send("Hola mundo. Altos middlewares");
});

app.use("/api/productos", productosRouter);
app.use("/api/categorias", categoriasRouter);
app.use('/auth', authRouter);


app.use((req, res, next) => {
	res.status(404).send("Recurso no encontrado o ruta inválida");
});

app.listen(PORT, () => {
	console.log(`Servidor corriendo en http://localhost:${PORT}`);
});



