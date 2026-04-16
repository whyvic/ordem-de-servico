import { PrismaClient } from "@prisma/client";

// Cria uma variável global para o Prisma (o padrão Singleton).
// Isto impede que o Next.js crie centenas de ligações ao MongoDB
// cada vez que recarrega a página durante o desenvolvimento.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Se a ligação já existir, usa-a. Se não, cria uma nova.
export const prisma = globalForPrisma.prisma ?? new PrismaClient();

// Mantém a ligação viva em ambiente de desenvolvimento
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;