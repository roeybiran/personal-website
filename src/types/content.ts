import type { CollectionEntry } from "astro:content";

export type ItemData = CollectionEntry<"items">["data"];
export type ItemType = ItemData["type"];
