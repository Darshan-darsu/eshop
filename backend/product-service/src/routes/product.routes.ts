import express, { Router } from "express";
import { createDiscount, createProduct, deleteDiscountCodes, deleteProduct, deleteProductImage, getCategories, getDiscountCodes, getShopProducts, restoreProduct, uploadProductImage } from "../controllers/product.controller";
import { isAuthenticated } from "@eshop/common";

const router: Router = express.Router();

router.get("/get-categories", getCategories);


// Discount Code
router.post("/create-discount-code",isAuthenticated, createDiscount);
router.get("/get-discount-codes",isAuthenticated, getDiscountCodes);
router.delete("/delete-discount-code/:id", isAuthenticated,deleteDiscountCodes);

// Product Image creation and deletion
router.post("/upload-product-image",isAuthenticated,uploadProductImage)
router.delete("/delete-product-image",isAuthenticated,deleteProductImage);
router.post("/create-product",isAuthenticated,createProduct)
router.get("/get-shop-products",isAuthenticated,getShopProducts)
router.delete("/delete-product/:productId",isAuthenticated,deleteProduct)
router.put("/restore-product/:productId",isAuthenticated,restoreProduct)

export default router;
