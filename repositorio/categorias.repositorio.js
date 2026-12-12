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

const categoriesCollection = collection(db, 'categorias');


export async function getCategoriaById(id) {
	const categoriaDoc = await getDoc(doc(categoriesCollection, id));

	if (categoriaDoc.exists()) {
		return {
			id: categoriaDoc.id,
			...categoriaDoc.data()
		};
	}

	return null;
}


export async function getAllCategories() {
	const querySnapshot = await getDocs(categoriesCollection);

	return querySnapshot.docs.map(document => ({
		id: document.id,
		...document.data()
	}));
}


export async function saveCategoria(categoria) {
	const documentRef = await addDoc(
		categoriesCollection,
		categoria
	);

	return documentRef.id;
}


export async function updateCategoria(id, categoria) {
	await updateDoc(
		doc(categoriesCollection, id),
		categoria
	);
}


export async function deleteCategoria(id) {
	await deleteDoc(
		doc(categoriesCollection, id)
	);
}

export async function seedCategorias(categorias) {
	const resultados = [];

	for (const categoria of categorias) {
		const { id, ...datosCategoria } = categoria;

		const documentRef = await addDoc(
			categoriesCollection,
			datosCategoria
		);

		resultados.push({
			id: documentRef.id,
			...datosCategoria
		});
	}

	return resultados;
}