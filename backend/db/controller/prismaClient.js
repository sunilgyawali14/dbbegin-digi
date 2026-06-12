const { PrismaClient } = require('../generated/prisma');

// Ensure DATABASE_URL is available
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL environment variable is not set!');
  process.exit(1);
}

const prisma = new PrismaClient();

console.log('✓ Prisma Client initialized successfully (using generated client)');

module.exports = prisma;
