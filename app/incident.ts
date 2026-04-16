"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function createIncident(formData: FormData) {
  const machineName = formData.get("machineName") as string;
  const typeOfOccurrence = formData.get("typeOfOccurrence") as string;
  const description = formData.get("description") as string;
  const severity = formData.get("severity") as string;

  if (!machineName || !typeOfOccurrence || !description || !severity) {
    throw new Error("Todos os campos são obrigatórios.");
  }

  try {
    const newIncident = await prisma.incident.create({
      data: {
        machineName,
        typeOfOccurrence,
        description,
        severity,
      },
    });

    revalidatePath("/");
    return newIncident;
  } catch (error) {
    console.error("Erro ao criar incidente:", error);
    throw new Error("Falha ao criar o incidente. Tente novamente.");
  }
}