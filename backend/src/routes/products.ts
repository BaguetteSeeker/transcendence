import { Router } from 'express';
import { asyncHandler, badRequest, stringQuery } from '../http';
import { parseProductQuery } from '../products/products.query';
import { findProduct, listCategories, searchProducts } from '../products/products.service';

export const productsRouter = Router();

/** GET /api/products?q=&category=&seller=&minPriceWei=&maxPriceWei=&sort=newest|price_asc|price_desc&page=&pageSize= */
productsRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    res.json(await searchProducts(parseProductQuery(stringQuery(req.query))));
  }),
);

/** GET /api/products/categories - declared before /:id so it is matched first */
productsRouter.get(
  '/categories',
  asyncHandler(async (_req, res) => {
    res.json(await listCategories());
  }),
);

/** GET /api/products/:id */
productsRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    if (!/^\d{1,10}$/.test(req.params.id!)) throw badRequest('id must be a positive integer');
    res.json(await findProduct(Number(req.params.id)));
  }),
);
