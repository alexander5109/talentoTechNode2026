import express from "express";
import { categoriasController } from "../controllers/categorias.controller.js";
import authentication from '../middlewares/authentication.js';

const router = express.Router();

router.get("/", categoriasController.obtenerTodos);
router.get("/codigo/:codigo", categoriasController.obtenerPorCodigo);
router.get("/:id", categoriasController.obtenerPorId);

// con auth
router.post("/", authentication, categoriasController.crear);
router.put("/:id", authentication, categoriasController.modificarCompleto);
router.patch("/:id", authentication, categoriasController.modificarParcial);
router.delete("/:id", authentication, categoriasController.eliminar);

export default router;