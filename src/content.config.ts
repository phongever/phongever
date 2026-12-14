import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { ProjectStatus } from "./lib/project-status";

const blogCollection = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
  }),
});

const notesCollection = defineCollection({
  loader: glob({ base: "./src/content/notes", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    tags: z.array(z.string()),
  }),
});

const tagsCollection = defineCollection({
  loader: glob({ base: "./src/content/tags", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
  }),
});

const projectsCollection = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    status: z.enum(ProjectStatus),
  }),
});

export const collections = {
  blog: blogCollection,
  notes: notesCollection,
  tags: tagsCollection,
  projects: projectsCollection,
};
