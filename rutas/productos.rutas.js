import express from "express";
import { productosController } from "../controllers/productos.controller.js";

const router = express.Router();

router.get("/", productosController.obtenerTodos);
router.get("/:id", productosController.obtenerPorId);

router.post("/", productosController.crear);

router.put("/:id", productosController.modificarCompleto);
router.patch("/:id", productosController.modificarParcial);
router.delete("/:id", productosController.eliminar);

export default router;