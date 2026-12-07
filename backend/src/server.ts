import { createApp } from './app';
import { env } from './config/env';
import { prisma } from './config/prisma';
import { API_PREFIX } from './constants';

const start = async () => {
  await prisma.$connect();
  const server = createApp().listen(env.PORT, () => {
    console.log(`MediCare API listening on http://localhost:${env.PORT}${API_PREFIX}`);
    console.log(`API docs available at http://localhost:${env.PORT}/api/docs`);
  });

  const shutdown = (signal: string) => {
    console.log(`${signal} received, shutting down`);
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

start().catch(async (error) => {
  console.error('Failed to start MediCare API', error);
  await prisma.$disconnect();
  process.exit(1);
});
