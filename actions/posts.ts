"use server";

import { revalidatePath, revalidateTag }  from "next/cache";

import { prisma } from "@/lib/prisma";
import { incrementPostViews } from "@/lib/queries";
import { slugify } from "@/lib/utils";

export type PostActionState = {
  success: boolean;
  message: string;
};

function isAuthorized(password: string): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD;
  return Boolean(adminPassword && password === adminPassword);
}

export async function createBlogPost(
  _prevState: PostActionState,
  formData: FormData
): Promise<PostActionState> {
  const password = String(formData.get("password") || "");
  if (!isAuthorized(password)) {
    return {
      success: false,
      message: "Unauthorized: Invalid admin password.",
    };
  }

  const title = String(formData.get("title") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const tagsRaw = String(formData.get("tags") || "");
  const published = formData.get("published") === "on";

  if (!title || !excerpt || !content) {
    return {
      success: false,
      message: "Title, excerpt, and article content are all required.",
    };
  }

  const tags = tagsRaw
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  try {
    const baseSlug = slugify(title);
    const existing = await prisma.post.findUnique({ where: { slug: baseSlug } });
    const slug = existing
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    await prisma.post.create({
      data: {
        title,
        slug,
        excerpt,
        content,
        tags,
        published,
        publishedAt: published ? new Date() : null,
      },
    });

    revalidatePath("/");
    revalidatePath("/blog");
    revalidateTag("posts", "max")
    revalidatePath("/admin");

    return {
      success: true,
      message: published
        ? "Article published live to your portfolio!"
        : "Draft saved successfully.",
    };
  } catch (error) {
    console.error("Failed to create blog post:", error);
    return {
      success: false,
      message: "Database error while saving post. Please try again.",
    };
  }
}

export async function recordPostView(slug: string): Promise<void> {
  await incrementPostViews(slug);
}

export async function togglePostPublish(
  id: string,
  password: string
): Promise<PostActionState> {
  if (!isAuthorized(password)) {
    return {
      success: false,
      message: "Unauthorized: Invalid admin password.",
    };
  }

  try {
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) {
      return { success: false, message: "Article not found." };
    }

    const nextPublished = !post.published;

    await prisma.post.update({
      where: { id },
      data: {
        published: nextPublished,
        publishedAt: nextPublished ? post.publishedAt ?? new Date() : null,
      },
    });

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/admin");

    return {
      success: true,
      message: nextPublished ? "Article published." : "Article unpublished.",
    };
  } catch (error) {
    console.error("Failed to toggle post status:", error);
    return {
      success: false,
      message: "Failed to update publish status.",
    };
  }
}

export async function deleteBlogPost(
  id: string,
  password: string
): Promise<PostActionState> {
  if (!isAuthorized(password)) {
    return {
      success: false,
      message: "Unauthorized: Invalid admin password.",
    };
  }

  try {
    await prisma.post.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/admin");

    return {
      success: true,
      message: "Article deleted.",
    };
  } catch (error) {
    console.error("Failed to delete blog post:", error);
    return {
      success: false,
      message: "Failed to delete article.",
    };
  }
}
