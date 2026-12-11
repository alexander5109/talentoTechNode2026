import express from "express";
import { productoController } from "../controladores/producto.controller.js";

const router = express.Router();

router.get("/", productoController.obtenerTodos);
router.get("/:id", productoController.obtenerPorId);

router.post("/", productoController.crear);

router.put("/:id", productoController.modificarCompleto);
router.patch("/:id", productoController.modificarParcial);

export default router;