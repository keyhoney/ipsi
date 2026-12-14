/**
 * 입시 데이터 목록 페이지 (/ipsi)
 */
import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { getAllPosts, type IpsiPostMeta } from '../features/ipsi/lib/posts';
import { IpsiCard } from '../features/ipsi/components/IpsiCard';

export function IpsiListPage() {
  const [posts, setPosts] = useState<IpsiPostMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterUniversity, setFilterUniversity] = useState('전체');

  useEffect(() => {
    getAllPosts()
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const universities = ['전체', ...Array.from(new Set(posts.map((p) => p.university)))];

  const filtered = posts.filter((p) => {
    const matchUni = filterUniversity === '전체' || p.university === filterUniversity;
    const q = search.trim().toLowerCase();
    const matchSearch =
      q === '' ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.university.toLowerCase().includes(q) ||
      p.major.toLowerCase().includes(q);
    return matchUni && matchSearch;
  });

  return (
    <div>
      {/* 페이지 헤더 */}
      <div className="mb-8 border-b border-slate-200 pb-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold text-indigo-600">ADMISSION DATA</p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">입시 데이터</h1>
            <p className="mt-3 max-w-xl text-slate-600">
              대학별 입시 정보와 결과를 데이터로 정리했습니다. 전형별 자료를 확인하고 내려받으세요.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm shadow-sm md:self-auto">
            <span className="font-semibold text-slate-900">{posts.length}</span>
            <span className="text-slate-500">개의 데이터</span>
          </div>
        </div>
      </div>

      {/* 검색 + 필터 */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="대학명, 학과, 전형 검색"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <SlidersHorizontal className="h-3.5 w-3.5" /> 대학
          </span>
          {universities.map((uni) => (
            <button
              key={uni}
              type="button"
              onClick={() => setFilterUniversity(uni)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                filterUniversity === uni
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {uni}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="py-16 text-center text-slate-500">불러오는 중...</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
          <p className="text-lg font-medium text-slate-700">조건에 맞는 데이터가 없습니다.</p>
          <p className="mt-2 text-sm text-slate-500">검색어나 대학 필터를 바꿔 보세요.</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <IpsiCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
