import express from "express";
import { categoriasController } from "../controllers/categorias.controller.js";

const router = express.Router();

router.get("/", categoriasController.obtenerTodos);

router.get("/codigo/:codigo", categoriasController.obtenerPorCodigo);
router.get("/:id", categoriasController.obtenerPorId);

router.post("/", categoriasController.crear);

router.put("/:id", categoriasController.modificarCompleto);
router.patch("/:id", categoriasController.modificarParcial);
router.delete("/:id", categoriasController.eliminar);

export default router;