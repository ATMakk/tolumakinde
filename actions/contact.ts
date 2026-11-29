"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export type ContactFormState = {
  success: boolean;
  message: string;
};

export async function submitContactMessage(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const subject = String(formData.get("subject") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    return {
      success: false,
      message: "Please provide your name, email address, and message.",
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email address.",
    };
  }

  try {
    await prisma.contactMessage.create({
      data: {
        name,
        email,
        subject: subject || "Portfolio Inquiry",
        message,
      },
    });

    revalidatePath("/admin");

    return {
      success: true,
      message: "Message received. I'll get back to you shortly.",
    };
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
