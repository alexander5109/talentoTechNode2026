import { productos } from "./productos.js";
import { categorias } from "./categorias.js";
import { seedProducts } from "../repositorios/productos.repositorio.js";
import { seedCategorias } from "../repositorios/categorias.repositorio.js";

try {
	const resultados = await seedProducts(productos);

	console.log(`${resultados.length} productos cargados correctamente`);
} catch (error) {
	console.error("Error cargando productos:", error);
}


try {
	const resultados = await seedCategorias(categorias);

	console.log(`${resultados.length} categorias cargadas correctamente`);
} catch (error) {
	console.error("Error cargando categorías:", error);
}