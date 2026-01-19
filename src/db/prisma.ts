// lib/prisma.ts
import { PrismaClient } from '@/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

function createPrismaClient() {
  // You can also read from different env vars or config files
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error('DATABASE_URL is not defined in environment variables');
  }

  const adapter = new PrismaPg({
    connectionString,
    // You can add more options here if needed
    // ssl: { rejectUnauthorized: false }, // for some cloud providers
    // connectionTimeoutMillis: 5000,
  });

  const prisma = new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'info', 'warn', 'error']
        : ['error'],
  });

  // Optional: Add helpful global middleware/debug helpers
  // prisma.$use(async (params, next) => { ... })

  return prisma;
}

// Singleton pattern - very common in Next.js / Node apps
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}