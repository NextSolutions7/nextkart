# NEXTKART - Vercel + Neon starter

Next.js 15 + Prisma + Neon PostgreSQL. Phase 1 foundation: schema, seed, product API, health check, storefront list with WhatsApp ordering.

## 1. Create the Neon database
1. Sign up at https://neon.tech and create a project (pick the Singapore or Mumbai-nearest region).
2. Open **Connect** and copy two strings:
   - **Pooled** connection (host contains `-pooler`) -> `DATABASE_URL`
   - **Direct** connection (turn "Connection pooling" off) -> `DIRECT_URL`

## 2. Run locally
```bash
npm install
cp .env.example .env        # paste the two Neon strings
npx prisma migrate dev --name init   # creates tables and a migrations/ folder
npm run db:seed
npm run dev                 # http://localhost:3000  and  /api/health
```
Commit the generated `prisma/migrations` folder.

## 3. Deploy to Vercel
1. Push this folder to a GitHub repo.
2. In Vercel: **Add New > Project**, import the repo (framework: Next.js).
3. Add environment variables: `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_SITE_URL`.
   (Alternative: Vercel **Storage > Neon** integration adds the DB variables for you; map them to the two names above.)
4. Deploy. Then apply migrations to production once, from your computer:
   ```bash
   npx prisma migrate deploy
   npm run db:seed
   ```
   (run with the production `.env` values).
5. Open `https://YOUR-APP.vercel.app/api/health` - it should return `{"ok":true}`.
6. Add your custom domain under **Settings > Domains**.

## Notes
- Prices are stored in paise.
- Never commit `.env`. Razorpay and Cloudinary secrets stay server-side.
- Next phases: auth, cart/checkout, Razorpay, admin, GST invoices.
