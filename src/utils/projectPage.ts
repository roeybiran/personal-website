import type { CollectionEntry } from "astro:content";

export const hasProjectPage = (entry: CollectionEntry<"items">) =>
  entry.data.visible && Boolean(entry.body?.trim());

export const projectPageURL = (id: string) => `/work/${id}/`;
