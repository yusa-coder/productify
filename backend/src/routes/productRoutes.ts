import { Router } from "express";
import * as productControllers from "../controllers/productControllers";
import { requireAuth } from "@clerk/express";

const router = Router();

router.get("/", productControllers.getAllProducts)

// GET /api/products/my - Get current user's products (protected)
router.get("/my", requireAuth, productControllers.getMyProducts);

// GET /api/products/:id - Get single product by ID (public)
router.get("/:id", productControllers.getProductById);

// POST /api/products - Create new product (protected)
router.post("/", requireAuth, productControllers.createProduct);

// PUT /api/products/:id - Update product (protected - owner only)
router.put("/:id", requireAuth, productControllers.updateProduct);

// DELETE /api/products/:id - Delete product (protected - owner only)
router.delete("/:id", requireAuth, productControllers.deleteProduct);

export default router;
