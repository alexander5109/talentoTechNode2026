export class Producto {
	constructor({
		id,
		nombre,
		precio,
		stock,
		categoriaCodigo
	}) {
		this.id = id;
		this.nombre = nombre;
		this.precio = precio;
		this.stock = stock;
		this.categoriaCodigo = categoriaCodigo;
	}
}