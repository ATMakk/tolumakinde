"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function logResumeDownload(source = "unknown") {
  try {
    await prisma.resumeDownload.create({
      data: {
        version: "v1",
        source,
      },
    });
    revalidatePath("/admin");
  } catch (error) {
    console.error("Failed to log resume download:", error);
  }
}
