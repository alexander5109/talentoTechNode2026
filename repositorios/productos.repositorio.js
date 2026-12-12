import { db } from '../data/data.js';

import {
	collection,
	getDocs,
	getDoc,
	addDoc,
	deleteDoc,
	updateDoc,
	doc
} from 'firebase/firestore';

const productsCollection = collection(db, 'productos');

export async function getProductById(id) {
	const productDoc = await getDoc(doc(productsCollection, id));

	if (productDoc.exists()) {
		return {
			id: productDoc.id,
			...productDoc.data()
		};
	}

	return null;
}

export async function getAllProducts() {
	const querySnapshot = await getDocs(productsCollection);
	return querySnapshot.docs.map(document => ({
		id: document.id,
		...document.data()
	}));
}

export async function saveProduct(producto) {
	const documentRef = await addDoc(productsCollection, producto);
	return documentRef.id;
}

export async function updateProduct(id, producto) {
	await updateDoc(doc(productsCollection, id), producto);
}

export async function deleteProduct(id) {
	await deleteDoc(doc(productsCollection, id));
}

export async function seedProducts(productos) {
	const resultados = [];

	for (const producto of productos) {
		console.log("Adding:\n" + JSON.stringify(producto, null, 2));
		const documentRef = await addDoc(
			productsCollection,
			producto
		);

		resultados.push({
			id: documentRef.id,
			...producto
		});
	}

	return resultados;
}