/**
 * 입시 데이터 글 로딩 유틸리티
 *
 * 글은 Git 저장소의 src/content/ipsi/*.mdx 파일이며, Pages CMS에서 작성합니다.
 * .mdx 파일은 Vite MDX 플러그인이 React 컴포넌트로 컴파일하고,
 * frontmatter 는 remark-mdx-frontmatter 가 모듈의 named export 로 내보냅니다.
 */
import type { ComponentType } from 'react';

export interface AdmissionFile {
  name: string;
  url: string;
  type: 'pdf' | 'image' | 'excel' | 'other';
}

export interface IpsiPostMeta {
  slug: string;
  title: string;
  description: string;
  university: string;
  major: string;
  year: number;
  tags: string[];
  coverImage?: string;
  admissionFiles?: AdmissionFile[];
  date: string;
}

export type MdxComponentsMap = Record<string, ComponentType<never>>;

export type IpsiContent = ComponentType<{ components?: MdxComponentsMap }>;

export interface IpsiPost extends IpsiPostMeta {
  Content: IpsiContent;
}

interface MdxModule {
  default: IpsiContent;
  frontmatter?: Record<string, unknown>;
}

const modules = import.meta.glob<MdxModule>('/src/content/ipsi/*.mdx');

function extractDateFromSlug(slug: string): string {
  const match = slug.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : new Date().toISOString().slice(0, 10);
}

function toStringValue(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function toMeta(slug: string, frontmatter: Record<string, unknown>): IpsiPostMeta {
  const admissionFiles = Array.isArray(frontmatter.admissionFiles)
    ? (frontmatter.admissionFiles as AdmissionFile[])
    : undefined;

  return {
    slug,
    title: toStringValue(frontmatter.title, '무제'),
    description: toStringValue(frontmatter.description),
    university: toStringValue(frontmatter.university),
    major: toStringValue(frontmatter.major),
    year: typeof frontmatter.year === 'number' ? frontmatter.year : Number(frontmatter.year) || new Date().getFullYear(),
    tags: Array.isArray(frontmatter.tags) ? frontmatter.tags.map((tag) => String(tag)) : [],
    coverImage: frontmatter.coverImage ? String(frontmatter.coverImage) : undefined,
    admissionFiles,
    date: extractDateFromSlug(slug),
  };
}

export async function getAllPosts(): Promise<IpsiPostMeta[]> {
  const posts: IpsiPostMeta[] = [];

  for (const [path, loader] of Object.entries(modules)) {
    const mod = await loader();
    const slug = path.split('/').pop()?.replace(/\.mdx$/, '') ?? '';
    posts.push(toMeta(slug, mod.frontmatter ?? {}));
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

export async function getPostBySlug(slug: string): Promise<IpsiPost | null> {
  const loader = modules[`/src/content/ipsi/${slug}.mdx`];
  if (!loader) return null;

  const mod = await loader();
  return { ...toMeta(slug, mod.frontmatter ?? {}), Content: mod.default };
}
