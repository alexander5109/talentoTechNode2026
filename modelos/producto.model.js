export class Producto {
	constructor({
		id,
		nombre,
		precio,
		stock,
		categoria
	}) {
		this.id = id;
		this.nombre = nombre;
		this.precio = precio;
		this.stock = stock;
		this.categoria = categoria;
	}
}