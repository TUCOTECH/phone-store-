import { Router, type IRouter, type Request, type Response } from "express";
import { db, productsTable } from "@workspace/db";
import { eq, ilike, or, and, sql } from "drizzle-orm";
import { ListProductsQueryParams, GetProductParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/products", async (req: Request, res: Response) => {
  try {
    const parsed = ListProductsQueryParams.safeParse(req.query);
    const { category, search, limit } = parsed.success
      ? parsed.data
      : { category: undefined, search: undefined, limit: 50 };

    const conditions = [];
    if (category) conditions.push(eq(productsTable.category, category));
    if (search) {
      conditions.push(
        or(
          ilike(productsTable.name, `%${search}%`),
          ilike(productsTable.brand ?? sql`''`, `%${search}%`),
        ),
      );
    }

    const products = await db
      .select()
      .from(productsTable)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .limit(limit ?? 50)
      .orderBy(productsTable.createdAt);

    res.json(
      products.map((p) => ({
        ...p,
        price: Number(p.price),
      })),
    );
  } catch (err) {
    req.log.error({ err }, "Failed to list products");
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

router.get("/products/featured", async (req: Request, res: Response) => {
  try {
    const products = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.featured, true))
      .limit(8);

    res.json(products.map((p) => ({ ...p, price: Number(p.price) })));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch featured products");
    res.status(500).json({ error: "Failed to fetch featured products" });
  }
});

router.get("/products/stats", async (req: Request, res: Response) => {
  try {
    const rows = await db
      .select({
        category: productsTable.category,
        count: sql<number>`count(*)::int`,
      })
      .from(productsTable)
      .groupBy(productsTable.category);

    const stats = { total: 0, phones: 0, computers: 0, accessories: 0 };
    for (const row of rows) {
      const count = Number(row.count);
      stats.total += count;
      if (row.category === "phones") stats.phones = count;
      else if (row.category === "computers") stats.computers = count;
      else if (row.category === "accessories") stats.accessories = count;
    }

    res.json(stats);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch product stats");
    res.status(500).json({ error: "Failed to fetch product stats" });
  }
});

router.get("/products/:id", async (req: Request, res: Response) => {
  try {
    const parsed = GetProductParams.safeParse({ id: Number(req.params.id) });
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid product ID" });
      return;
    }

    const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, parsed.data.id));

    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }

    res.json({ ...product, price: Number(product.price) });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch product");
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

export default router;
