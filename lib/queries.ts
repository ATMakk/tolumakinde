import { cacheTag } from "next/cache";
import { prisma } from "./prisma";

export async function getAllProjects() {
  "use cache";
  cacheTag("projects");

  try {
    const projects = await prisma.project.findMany({
      orderBy: [
        { upcoming: "desc" },
        { featured: "desc" },
        { order: "asc" },
        { createdAt: "desc" },
      ],
    });
    console.log("[DEBUG] getAllProjects fetched count:", projects.length);
    return projects;
  } catch (error) {
    console.error("[DEBUG] getAllProjects FAILED:", error);
    return [];
  }
}

export async function getProjectBySlug(slug: string) {
  "use cache";
  cacheTag("projects");

  try {
    return await prisma.project.findUnique({
      where: { slug },
    });
  } catch (error) {
    console.error("[DEBUG] getProjectBySlug FAILED:", error);
    return null;
  }
}

export async function getPublishedPosts(limit?: number) {
  "use cache";
  cacheTag("posts");

  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      ...(limit ? { take: limit } : {}),
    });
    console.log("[DEBUG] getPublishedPosts fetched count:", posts.length);
    return posts;
  } catch (error) {
    console.error("[DEBUG] getPublishedPosts FAILED:", error);
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  "use cache";
  cacheTag("posts");

  try {
    return await prisma.post.findUnique({
      where: { slug },
    });
  } catch (error) {
    console.error("[DEBUG] getPostBySlug FAILED:", error);
    return null;
  }
}

export async function incrementPostViews(slug: string) {
  return prisma.post.update({
    where: { slug },
    data: { views: { increment: 1 } },
  });
}

export async function getAdminDashboardData() {
  const [posts, messages, resumeCount] = await Promise.all([
    prisma.post.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.resumeDownload.count(),
  ]);

  return { posts, messages, resumeCount };
}
