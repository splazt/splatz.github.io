import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type Project = CollectionEntry<'projects'>;
export type ProjectKo = CollectionEntry<'projectsKo'>;

export const projectPath = (p: Project) => `/projects/${p.data.permalink ?? p.id}`;

export async function allProjects(): Promise<Project[]> {
  const list = await getCollection('projects', ({ data }) => !data.draft);
  return list.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function featuredProjects(): Promise<Project[]> {
  const list = (await allProjects()).filter((p) => p.data.featured);
  return list.sort((a, b) => (a.data.featuredOrder ?? 999) - (b.data.featuredOrder ?? 999));
}

/** The Korean version (index.ko.md) of a project, if one exists. */
export const koVersion = (p: Project): Promise<ProjectKo | undefined> => getEntry('projectsKo', p.id);

/** Title and excerpt in the requested language, falling back to English. */
export async function projectText(p: Project, lang: Lang) {
  const ko = lang === 'ko' ? await koVersion(p) : undefined;
  return { title: ko?.data.title ?? p.data.title, excerpt: ko?.data.excerpt ?? p.data.excerpt, ko };
}

/** Static paths for the project detail pages (shared by / and /ko/). */
export async function projectStaticPaths() {
  const projects = await allProjects();
  return projects.map((p, i) => ({
    params: { slug: p.data.permalink ?? p.id },
    props: { project: p, newer: projects[i - 1], older: projects[i + 1] },
  }));
}
