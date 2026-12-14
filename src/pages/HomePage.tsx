/**
 * 홈 페이지: 아주 간단한 소개와 입시 데이터 진입 버튼만 둡니다.
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3 } from 'lucide-react';
import { getAllPosts } from '../features/ipsi/lib/posts';

export function HomePage() {
  const [summary, setSummary] = useState<{ posts: number; universities: number } | null>(null);

  useEffect(() => {
    getAllPosts()
      .then((posts) => {
        setSummary({
          posts: posts.length,
          universities: new Set(posts.map((p) => p.university)).size,
        });
      })
      .catch(() => setSummary(null));
  }, []);

  return (
    <div className="flex flex-col items-center py-14 text-center sm:py-24">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
        <BarChart3 className="h-3.5 w-3.5" />
        대학별 입시 데이터
      </span>

      <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl">
        대학별 입시 데이터를
        <br />
        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          한눈에 확인하세요.
        </span>
      </h1>

      <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
        입시 정보와 결과를 정리한 데이터를 확인하고, 원본 자료까지 내려받을 수 있습니다.
      </p>

      <Link
        to="/ipsi"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700"
      >
        입시 데이터 보기
        <ArrowRight className="h-4 w-4" />
      </Link>

      {summary && (
        <p className="mt-8 text-sm text-slate-500">
          총 <span className="font-semibold text-slate-900">{summary.posts}</span>개의 데이터 ·{' '}
          <span className="font-semibold text-slate-900">{summary.universities}</span>개 대학
        </p>
      )}
    </div>
  );
}
