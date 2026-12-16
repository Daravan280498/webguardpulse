import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const demoEmail = 'demo@vanguardpulse.local';
  const passwordHash = await bcrypt.hash('DemoPass123!', 12);

  const user = await prisma.user.upsert({
    where: { email: demoEmail },
    update: {},
    create: {
      email: demoEmail,
      passwordHash,
      fullName: 'Alex Rivera',
      companyName: 'Vanguard Digital Labs',
    },
  });

  await prisma.website.upsert({
    where: {
      userId_domain: {
        userId: user.id,
        domain: 'example.com',
      },
    },
    update: {},
    create: {
      userId: user.id,
      domain: 'example.com',
      baseUrl: 'https://example.com',
      name: 'Example Domain',
    },
  });

  console.log(`✅ Seeded demo account: ${demoEmail} / DemoPass123!`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });