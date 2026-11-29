"use client";

import { useEffect, useRef } from "react";
import { recordPostView } from "@/actions/posts";

export function PostViewTracker({ slug }: { slug: string }) {
  const trackedSlug = useRef<string | null>(null);

  useEffect(() => {
    if (trackedSlug.current === slug) return;
    trackedSlug.current = slug;

    void recordPostView(slug).catch((error: unknown) => {
      console.error("Failed to record article view:", error);
    });
  }, [slug]);

  return null;
}
