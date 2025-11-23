import { Request, Response, NextFunction } from "express";
import {
  AuthError,
  imageKitClient,
  NotFoundError,
  prisma,
  ValidationError,
} from "@eshop/common";

export const getCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const config = await prisma.site_config.findFirst();
    if (!config) {
      return res.status(404).json({ message: "Categories not found" });
    }
    return res.status(200).json({
      categories: config.categories,
      subcategories: config.subCategories,
    });
  } catch (error) {
    console.log(error, "error in get categories");
    return next(error);
  }
};
interface SellerRequest extends Request {
  seller?: any;
}
// Creating discount code
export const createDiscount = async (
  req: SellerRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { public_name, discountType, discountValue, discountCode } = req.body;
    if (!public_name || !discountType || !discountValue || !discountCode) {
      return res.status(404).json({ message: "All fields are mandate" });
    }
    const isCodeExist = await prisma.discount_codes.findUnique({
      where: { discountCode },
    });
    if (isCodeExist) {
      return next(new ValidationError("DiscountCode already exist"));
    }
    const discount_code = await prisma.discount_codes.create({
      data: {
        public_name,
        discountType,
        discountValue: parseFloat(discountValue),
        discountCode,
        sellerId: req.seller.id,
      },
    });

    return res
      .status(200)
      .json({ message: "Discount created successfully !", discount_code });
  } catch (error) {
    console.log(error, "error in get categories");
    return next(error);
  }
};

// Getting all discount codes
export const getDiscountCodes = async (
  req: SellerRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const discount_codes = await prisma.discount_codes.findMany({
      where: { sellerId: req.seller.id },
    });

    return res.status(200).json({ success: true, discount_codes });
  } catch (error) {
    console.log(error, "error in get categories");
    return next(error);
  }
};

// Delete  discount codes
export const deleteDiscountCodes = async (
  req: SellerRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const sellerId = req.seller.id;

    const discount_code = await prisma.discount_codes.findUnique({
      where: { id: id },
      select: { id: true, sellerId: true },
    });
    if (!discount_code) {
      return next(new NotFoundError("Discount Code not found!"));
    }
    if (discount_code.sellerId !== sellerId) {
      return next(new AuthError("Unauthorized Error "));
    }
    await prisma.discount_codes.delete({ where: { id } });

    return res.status(200).json({ message: "Deleted Successfully!" });
  } catch (error) {
    console.log(error, "error in get categories");
    return next(error);
  }
};

// upload product image
export const uploadProductImage = async (
  req: SellerRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { fileName } = req.body;
    const response = await imageKitClient.files.upload({
      file: fileName,
      fileName: `product-${Date.now()}.jpg`,
      folder: "/products",
    });
    res.status(200).json({ file_url: response.url, fileId: response.fileId });
  } catch (error) {
    return next(error);
  }
};

// delete product image
export const deleteProductImage = async (
  req: SellerRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { fileId } = req.body;
    const response = await imageKitClient.files.delete(fileId);
    res.status(200).json({ sucess: true, response });
  } catch (error) {
    return next(error);
  }
};

// Create product
export const createProduct = async (
  req: SellerRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      title,
      short_description,
      detailed_description,
      warranty,
      custom_specifications,
      slug,
      tags,
      cash_on_delivery,
      brand,
      video_url,
      category,
      colors = [],
      sizes = [],
      discountCodes,
      stock,
      sale_price,
      regular_price,
      subCategory,
      customProperties = {},
      images = [],
    } = req.body;
    console.log(req.body, "datat-------------------------------");
    if (
      !title ||
      !slug ||
      !short_description ||
      !subCategory ||
      !category ||
      !sale_price ||
      !stock ||
      !tags
    ) {
      return next(new ValidationError("Missing Required Fields"));
    }
    const parsedSizes =
      typeof sizes === "string"
        ? sizes
            .split(",")
            .map((s) => s.trim())
            .filter((s) => s)
        : Array.isArray(sizes)
        ? sizes
        : [];
    if (!req.seller.id) {
      return next(new AuthError("Only seller can create products!"));
    }
    const slugChecking = await prisma.products.findUnique({ where: { slug } });
    if (slugChecking) {
      return next(
        new ValidationError("Slug already exist please use different slug")
      );
    }
    const newProduct = await prisma.products.create({
      data: {
        title,
        short_description,
        detailed_description,
        warranty,
        custom_specifications: custom_specifications || {},
        slug,
        tags: Array.isArray(tags) ? tags : tags.split(","),
        cashonDelivery: cash_on_delivery,
        brand,
        video_url,
        category,
        colors: colors || [],
        sizes: parsedSizes || [],
        discount_codes: discountCodes.map((codeId: string) => codeId),
        stock: parseInt(stock),
        sale_price: parseFloat(sale_price),
        regular_price: parseFloat(regular_price),
        subCategory,
        custom_properties: customProperties || {},
        images: {
          create: images
            .filter((img: any) => img && img.fileId && img.file_url)
            .map((image: any) => ({
              file_id: image.fileId,
              url: image.file_url,
            })),
        },
        shopId: req.seller?.shop?.id,
      },

      include: { images: true },
    });
    return res.status(201).json({ success: true, newProduct });

    res.status(200).json({ sucess: true });
  } catch (error) {
    return next(error);
  }
};

// Get all products
export const getShopProducts = async (
  req: SellerRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.seller.id) {
      return next(new AuthError("Only seller can create products!"));
    }
    const products = await prisma.products.findMany({
      where: {
        shopId: req.seller?.shop?.id,
      },

      include: { images: true },
    });
    return res.status(201).json({ success: true, products });
  } catch (error) {
    console.log("Error in products get api", error);
    return next(error);
  }
};

// delete product
export const deleteProduct = async (
  req: SellerRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId } = req.params;
    const sellerId = req.seller?.shop?.id;
    console.log(sellerId, "product.shopId");
    if (!sellerId) {
      return next(new AuthError("Only seller can create products!"));
    }
    const product = await prisma.products.findUnique({
      where: { id: productId },
      select: { id: true, shopId: true, isDeleted: true },
    });
    console.log(sellerId, "product.shopId", product?.shopId);
    if (!product) {
      return next(new ValidationError("Product does not exist"));
    }
    if (product.shopId !== sellerId) {
      return next(new ValidationError("Seller Does not match"));
    }
    if (product.isDeleted) {
      return next(new ValidationError("Product already deleted"));
    }
    const deleteproduct = await prisma.products.update({
      where: { id: productId },
      data: { isDeleted: true, deletedAt: new Date(Date.now()) },
    });
    return res
      .status(201)
      .json({
        message: "Product is deleted",
        deletedAt: deleteproduct.deletedAt,
      });
  } catch (error) {
    console.log("Error in products delete api", error);
    return next(error);
  }
};

// Restore Delete Product
export const restoreProduct = async (
  req: SellerRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId } = req.params;
    const sellerId = req.seller?.shop?.id;
    if (!sellerId) {
      return next(new AuthError("Only seller can create products!"));
    }
    const product = await prisma.products.findUnique({
      where: { id: productId },
      select: { id: true, shopId: true, isDeleted: true },
    });
    if (!product) {
      return next(new ValidationError("Product does not exist"));
    }
    if (product.shopId !== sellerId) {
      return next(new ValidationError("Seller Does not match"));
    }
    if (!product.isDeleted) {
      return next(new ValidationError("Product is not in deleted state"));
    }
    const restoreProduct = await prisma.products.update({
      where: { id: productId },
      data: { isDeleted: false, deletedAt: null },
    });
    return res.status(201).json({ message: "Product is restored succesfully" });
  } catch (error) {
    console.log("Error in products restore api", error);
    return next(error);
  }
};
