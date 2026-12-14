import { Link } from 'react-router-dom';
import { ArrowUpRight, Paperclip } from 'lucide-react';
import type { IpsiPostMeta } from '../lib/posts';

interface IpsiCardProps {
  post: IpsiPostMeta;
}

export function IpsiCard({ post }: IpsiCardProps) {
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/60">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-100">
          {post.university}
        </span>
        <span className="text-xs font-medium text-slate-400">{post.year}학년도</span>
      </div>

      <Link to={`/ipsi/${post.slug}`} className="block">
        <h3 className="mb-2 text-lg font-bold leading-snug text-slate-900 transition group-hover:text-indigo-600">
          {post.title}
        </h3>
      </Link>

      <p className="mb-4 line-clamp-2 text-sm leading-6 text-slate-600">{post.description}</p>

      <div className="mt-1 flex flex-wrap gap-1.5">
        {post.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span>{post.major}</span>
          {post.admissionFiles && post.admissionFiles.length > 0 && (
            <span className="inline-flex items-center gap-1">
              <Paperclip className="h-3.5 w-3.5" />
              {post.admissionFiles.length}
            </span>
          )}
        </div>
        <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-indigo-500" />
      </div>
    </article>
  );
}
