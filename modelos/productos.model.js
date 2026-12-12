export class Producto {
	constructor({
		nombre,
		precio,
		stock,
		categoriaCodigo
	}) {
		this.nombre = nombre;
		this.precio = precio;
		this.stock = stock;
		this.categoriaCodigo = categoriaCodigo;
	}
}