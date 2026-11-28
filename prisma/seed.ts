import { PrismaClient, Condition } from "@prisma/client";
const db = new PrismaClient();

const items = [
  { n: "Dell Latitude 5420", b: "Dell", cpu: "Core i5 11th Gen", ram: 8, ssd: 256, mrp: 62000, p: 21999, st: 6 },
  { n: "HP EliteBook 840 G7", b: "HP", cpu: "Core i5 10th Gen", ram: 16, ssd: 512, mrp: 70000, p: 24999, st: 3 },
  { n: "Lenovo ThinkPad T480", b: "Lenovo", cpu: "Core i5 8th Gen", ram: 8, ssd: 256, mrp: 55000, p: 14499, st: 9 },
  { n: "Acer Aspire 5", b: "Acer", cpu: "Core i3 10th Gen", ram: 8, ssd: 256, mrp: 38000, p: 11999, st: 12 },
];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function main() {
  const cat = await db.category.upsert({
    where: { slug: "refurbished-laptops" }, update: {},
    create: { name: "Refurbished Laptops", slug: "refurbished-laptops" },
  });
  for (const i of items) {
    const brand = await db.brand.upsert({
      where: { slug: slug(i.b) }, update: {}, create: { name: i.b, slug: slug(i.b) },
    });
    await db.product.upsert({
      where: { slug: slug(i.n) }, update: {},
      create: {
        slug: slug(i.n), name: i.n, categoryId: cat.id, brandId: brand.id,
        condition: Condition.REFURBISHED_A, processor: i.cpu, os: "Windows 11", isFeatured: true,
        variants: { create: [{
          sku: "NK-" + slug(i.n).toUpperCase(), ramGb: i.ram, ssdGb: i.ssd,
          mrp: i.mrp * 100, price: i.p * 100, stock: i.st,
        }] },
      },
    });
  }
  await db.setting.upsert({
    where: { key: "whatsapp" }, update: {}, create: { key: "whatsapp", value: "919727671017" },
  });
  console.log("Seeded.");
}
main().finally(() => db.$disconnect());
