import 'dotenv/config';
import { execSync } from 'node:child_process';

export default async function setup() {
  const databaseUrl = process.env.TEST_DATABASE_URL as string;
  process.env.DATABASE_URL = databaseUrl;
  process.env.NODE_ENV = 'test';

  execSync('npx prisma migrate deploy', { env: { ...process.env, DATABASE_URL: databaseUrl }, stdio: 'pipe' });

  const { PrismaClient } = await import('@prisma/client');
  const { seedDatabase } = await import('../prisma/seed');
  const prisma = new PrismaClient({ datasourceUrl: databaseUrl });
  await seedDatabase(prisma, { bcryptRounds: 4 });
  await prisma.$disconnect();
}
