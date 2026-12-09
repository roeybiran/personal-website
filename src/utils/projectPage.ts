import type { CollectionEntry } from "astro:content";

export const hasProjectPage = (entry: CollectionEntry<"items">) =>
  Boolean(entry.body?.trim());

export const projectPageURL = (id: string) => `/work/${id}/`;
