import express from "express";
import { productosController } from "../controllers/productos.controller.js";
import authentication from '../middlewares/authentication.js';

const router = express.Router();

router.get("/", productosController.obtenerTodos);
router.get("/:id", productosController.obtenerPorId);

// con auth
router.post("/", authentication, productosController.crear);
router.put("/:id", authentication, productosController.modificarCompleto);
router.patch("/:id", authentication, productosController.modificarParcial);
router.delete("/:id", authentication, productosController.eliminar);

export default router;