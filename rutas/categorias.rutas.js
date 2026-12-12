import express from "express";
import { categoriaController } from "../controladores/categoria.controller.js";

const router = express.Router();

router.get("/", categoriaController.obtenerTodos);
router.get("/:id", categoriaController.obtenerPorId);

router.post("/", categoriaController.crear);

router.put("/:id", categoriaController.modificarCompleto);
router.patch("/:id", categoriaController.modificarParcial);

export default router;