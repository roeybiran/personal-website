import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const stack = z.array(
  z.enum([
    "Airtable",
    "AppKit",
    "C#",
    "Core Animation",
    "Core Graphics",
    "CSS",
    "Figma",
    "GSAP",
    "HTML",
    "JavaScript",
    "Next.js",
    "p5.js",
    "Photoshop",
    "PHP",
    "react-three-fiber",
    "Sketch",
    "SpriteKit",
    "Swift",
    "SwiftUI",
    "TypeScript",
    "Unity",
    "WordPress",
  ])
);
const responsibilities = z.array(z.enum(["Art", "Code", "Design"]));
const itemStatus = z.enum(["active", "discontinued", "archived"]);
const linkKind = z.enum(["site", "github", "download", "article"]);
const text = z.string().trim().min(1);
const link = z.strictObject({
  label: text,
  url: z.url(),
  kind: linkKind,
});
const metadata = z.strictObject({
  title: text,
  tagline: text.optional(),
  date: z.date(),
  status: itemStatus.default("active"),
  stack: stack.default([]),
  responsibilities: responsibilities.default([]),
  links: z.array(link).default([]),
  press: z.array(link.omit({ kind: true })).default([]),
});

const items = defineCollection({
  loader: glob({
    base: "./src/content/items",
    pattern: "*.md",
  }),
  schema: ({ image }) => {
    const imageMedia = z.strictObject({
      type: z.literal("image"),
      src: image(),
    });
    const cardMedia = z.discriminatedUnion("type", [
      imageMedia,
      z.strictObject({
        type: z.literal("video"),
        src: text.regex(/^\.\.\/item-media\/[^/]+\.mp4$/),
        poster: image(),
      }),
    ]);
    return metadata.extend({
      type: z.enum(["app", "web", "interaction", "game", "icon"]),
      media: cardMedia,
    });
  },
});

export const collections = { items };
