/**
 * 입시 데이터 상세 페이지 (/ipsi/:slug)
 */
import { useEffect, useState, type ReactNode } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays, GraduationCap, School } from 'lucide-react';
import { getPostBySlug, type IpsiPost } from '../features/ipsi/lib/posts';
import { ipsiMdxComponents } from '../features/ipsi/mdx-components';
import { AdmissionFileList } from '../features/ipsi/components/AdmissionFileList';

function MetaItem({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return (
    <div className="bg-white px-5 py-4">
      <p className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-400">
        {icon}
        {label}
      </p>
      <p className="text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}

export function IpsiDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<IpsiPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getPostBySlug(slug)
      .then((data) => {
        if (!data) setNotFound(true);
        else setPost(data);
        setLoading(false);
      })
      .catch(() => {
        setNotFound(true);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return <p className="py-20 text-center text-slate-500">불러오는 중...</p>;
  }

  if (notFound || !post) {
    return (
      <div className="py-20 text-center">
        <h1 className="mb-3 text-2xl font-bold text-slate-900">데이터를 찾을 수 없습니다</h1>
        <p className="mb-6 text-slate-600">존재하지 않거나 삭제된 데이터입니다.</p>
        <Link
          to="/ipsi"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" /> 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        to="/ipsi"
        className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
      >
        <ArrowLeft className="h-4 w-4" /> 입시 데이터 목록
      </Link>

      <header>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-100">
            {post.university}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {post.year}학년도
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
            <CalendarDays className="h-3.5 w-3.5" />
            {post.date}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">{post.description}</p>

        {post.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* 핵심 정보 요약 */}
      <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-sm sm:grid-cols-4">
        <MetaItem label="대학" value={post.university} icon={<School className="h-3.5 w-3.5" />} />
        <MetaItem label="학과/전형" value={post.major} icon={<GraduationCap className="h-3.5 w-3.5" />} />
        <MetaItem label="입시 연도" value={`${post.year}학년도`} icon={<CalendarDays className="h-3.5 w-3.5" />} />
        <MetaItem
          label="첨부 자료"
          value={`${post.admissionFiles?.length ?? 0}개`}
          icon={<GraduationCap className="h-3.5 w-3.5" />}
        />
      </div>

      {post.coverImage && (
        <img
          src={post.coverImage}
          alt={post.title}
          className="mt-8 w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
        />
      )}

      <div className="prose prose-slate mt-10 max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-700 prose-table:text-sm">
        <post.Content components={ipsiMdxComponents} />
      </div>

      {post.admissionFiles && post.admissionFiles.length > 0 && (
        <AdmissionFileList files={post.admissionFiles} />
      )}
    </article>
  );
}
