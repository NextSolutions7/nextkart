import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const query = z.object({
  brand: z.string().optional(),
  maxPrice: z.coerce.number().int().positive().optional(), // in rupees
  page: z.coerce.number().int().min(1).default(1),
});

// GET /api/products?brand=dell&maxPrice=20000&page=1
export async function GET(req: Request) {
  const parsed = query.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!parsed.success) return NextResponse.json({ error: "Invalid query" }, { status: 400 });
  const { brand, maxPrice, page } = parsed.data;

  try {
    const products = await db.product.findMany({
      where: {
        isActive: true,
        ...(brand && { brand: { slug: brand.toLowerCase() } }),
        ...(maxPrice && { variants: { some: { price: { lte: maxPrice * 100 } } } }),
      },
      include: { brand: true, variants: true, images: { take: 1, orderBy: { position: "asc" } } },
      orderBy: { createdAt: "desc" },
      take: 20,
      skip: (page - 1) * 20,
    });
    return NextResponse.json({ products });
  } catch (e) {
    console.error("GET /api/products", e);
    return NextResponse.json({ error: "Could not load products" }, { status: 500 });
  }
}
