import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getAllProjects, getPublishedPosts } from "@/lib/queries";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [projects, posts] = await Promise.all([
    getAllProjects(),
    getPublishedPosts(4),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        projects={projects.map(({ title, slug }: { title: string; slug: string }) => ({title, slug }))}
        posts={posts.map(({ title, slug }: { title: string; slug: string }) => ({title, slug }))}
      />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
