/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  /** Cloudflare R2 공개 버킷 URL (예: https://pub-xxx.r2.dev) */
  readonly VITE_R2_PUBLIC_URL?: string;
}
interface ImportMeta { readonly env: ImportMetaEnv; }

declare module '*.mdx' {
  import type { ComponentType } from 'react';

  const MDXComponent: ComponentType<{
    components?: Record<string, ComponentType<never>>;
  }>;
  export default MDXComponent;
  export const frontmatter: Record<string, unknown>;
}
