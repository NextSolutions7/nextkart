import { db } from "@/lib/db";

export const dynamic = "force-dynamic"; // read live data from Neon on every request

const inr = (paise: number) => "₹" + (paise / 100).toLocaleString("en-IN");
const WA = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919727671017";

export default async function Home() {
  const products = await db.product.findMany({
    where: { isActive: true },
    include: { brand: true, variants: { orderBy: { price: "asc" }, take: 1 } },
    orderBy: { createdAt: "desc" },
    take: 24,
  });

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: 24 }}>
      <h1>NEXTKART</h1>
      <p>Smart Technology. Better Prices.</p>
      {products.length === 0 && <p>No products yet. Run <code>npm run db:seed</code>.</p>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 16 }}>
        {products.map((p) => {
          const v = p.variants[0];
          if (!v) return null;
          const msg = encodeURIComponent(`Hi NEXTKART, I want to order: ${p.name} at ${inr(v.price)}`);
          return (
            <div key={p.id} style={{ border: "1px solid #dbe3f0", borderRadius: 8, padding: 14 }}>
              <small>{p.brand.name}</small>
              <h3 style={{ margin: "4px 0" }}>{p.name}</h3>
              <div style={{ fontSize: 13, color: "#5a6781" }}>
                {p.processor} · {v.ramGb} GB RAM · {v.ssdGb} GB SSD
              </div>
              <p><b>{inr(v.price)}</b> <s style={{ color: "#5a6781" }}>{inr(v.mrp)}</s></p>
              <a href={`https://wa.me/${WA}?text=${msg}`} target="_blank" rel="noopener"
                 style={{ display: "block", textAlign: "center", background: "#1fa855", color: "#fff", padding: 10, borderRadius: 6, textDecoration: "none" }}>
                Order on WhatsApp
              </a>
            </div>
          );
        })}
      </div>
    </main>
  );
}
