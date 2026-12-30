// Demo data for development. Safe to run several times.
// - `make seed`: resets the demo products.
// - `--if-empty` (run at backend start): only seeds a database with no products.
// Plain JS so it runs in the production image: it uses the compiled Prisma client.
const { randomBytes } = require('node:crypto');
const argon2 = require('argon2');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('../dist/generated/prisma/client');

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

// [category, name, description, price in ETH (2 decimals: Decimal(10,2))]
const products = [
  ['Electronics', 'Vintage film camera', 'Fully working 35mm camera from the 80s, with leather case.', '0.08'],
  ['Electronics', 'Mechanical keyboard', 'Tenkeyless keyboard with brown switches and PBT keycaps.', '0.05'],
  ['Electronics', 'Noise-cancelling headphones', 'Over-ear wireless headphones, 30h battery life.', '0.12'],
  ['Electronics', 'Portable speaker', 'Waterproof bluetooth speaker, ideal for the beach.', '0.03'],
  ['Electronics', 'E-reader', '6 inch e-ink screen with adjustable warm light.', '0.06'],
  ['Electronics', 'Retro game console', 'Plug-and-play console with 2 controllers.', '0.05'],
  ['Books', 'Clean Code', 'A handbook of agile software craftsmanship. Like new.', '0.01'],
  ['Books', 'The Pragmatic Programmer', '20th anniversary edition, a few notes in the margins.', '0.02'],
  ['Books', 'Mastering Ethereum', 'Building smart contracts and DApps.', '0.02'],
  ['Books', 'Dune', 'Classic science-fiction novel, paperback.', '0.01'],
  ['Books', 'Atlas of remote islands', 'Illustrated hardcover, beautiful condition.', '0.01'],
  ['Clothing', 'Denim jacket', 'Unisex denim jacket, size M.', '0.03'],
  ['Clothing', 'Wool scarf', 'Hand-knitted merino wool scarf.', '0.01'],
  ['Clothing', 'Running shoes', 'Lightweight running shoes, size 42, worn twice.', '0.04'],
  ['Clothing', 'Rain coat', 'Packable waterproof coat with hood.', '0.03'],
  ['Clothing', 'Leather belt', 'Full-grain leather belt with brass buckle.', '0.01'],
  ['Home', 'Ceramic coffee mug set', 'Set of 4 handmade mugs.', '0.01'],
  ['Home', 'Desk lamp', 'Adjustable LED desk lamp with 3 colour temperatures.', '0.02'],
  ['Home', 'Indoor plant', 'Monstera deliciosa in a 20cm pot.', '0.01'],
  ['Home', 'Cast iron pan', 'Pre-seasoned 26cm skillet.', '0.02'],
  ['Home', 'Linen bedding set', 'Queen size, washed linen, sand colour.', '0.04'],
  ['Home', 'Espresso machine', 'Manual espresso machine with steam wand.', '0.15'],
  ['Sports', 'Yoga mat', 'Non-slip 6mm yoga mat with carrying strap.', '0.01'],
  ['Sports', 'Road bike helmet', 'Lightweight helmet, size M, never crashed.', '0.03'],
  ['Sports', 'Climbing shoes', 'Size 41, resoled once.', '0.03'],
  ['Sports', 'Tennis racket', 'Graphite racket, grip size 2.', '0.03'],
  ['Sports', 'Camping tent', '2-person tent, 2.1kg, with footprint.', '0.07'],
  ['Sports', 'Dumbbell pair', 'Adjustable 2x10kg dumbbells.', '0.02'],
];

async function main() {
  if (process.argv.includes('--if-empty') && (await prisma.product.count()) > 0) {
    console.log('Products already present, demo seed skipped');
    return;
  }

  // Random password nobody knows: the demo account cannot log in.
  const passw = await argon2.hash(randomBytes(32).toString('hex'));
  const seller = await prisma.user.upsert({
    where: { email: 'demo.seller@example.com' },
    update: {},
    create: { email: 'demo.seller@example.com', username: 'demo_seller', passw, role: 'SELLER' },
  });

  await prisma.product.deleteMany({ where: { sellerId: seller.id } });
  const now = Date.now();
  await prisma.product.createMany({
    data: products.map(([category, name, description, price], i) => ({
      category,
      name,
      description,
      price,
      stock: (i % 5) + 1,
      sellerId: seller.id,
      createdAt: new Date(now - i * 3_600_000), // spread dates for the "newest" sort
    })),
  });

  console.log(`Seeded ${products.length} products for ${seller.username}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
