import 'dotenv/config';
import { execSync } from 'node:child_process';
import { PrismaClient } from '@prisma/client';
import { seedDatabase } from '../prisma/seed';

export default async function setup() {
  const databaseUrl = process.env.TEST_DATABASE_URL as string;
  process.env.DATABASE_URL = databaseUrl;
  process.env.NODE_ENV = 'test';

  execSync('npx prisma migrate deploy', { env: { ...process.env, DATABASE_URL: databaseUrl }, stdio: 'pipe' });

  const prisma = new PrismaClient({ datasourceUrl: databaseUrl });
  await seedDatabase(prisma, { bcryptRounds: 4 });
  await prisma.$disconnect();
}
