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


export async function getCategoryById(id) {
	const categoryDoc = await getDoc(doc(categoriesCollection, id));

	if (categoryDoc.exists()) {
		return {
			id: categoryDoc.id,
			...categoryDoc.data()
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


export async function saveCategory(category) {
	const documentRef = await addDoc(
		categoriesCollection,
		category
	);

	return documentRef.id;
}


export async function updateCategory(id, category) {
	await updateDoc(
		doc(categoriesCollection, id),
		category
	);
}


export async function deleteCategory(id) {
	await deleteDoc(
		doc(categoriesCollection, id)
	);
}


export async function seedCategories(categorias) {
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