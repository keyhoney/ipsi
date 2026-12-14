import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <p className="text-sm font-bold tracking-widest text-indigo-600">404</p>
      <h1 className="mt-3 text-3xl font-extrabold text-slate-900">페이지를 찾을 수 없습니다</h1>
      <p className="mt-3 text-slate-600">주소가 올바른지 확인해 주세요.</p>
      <Link
        to="/"
        className="mt-8 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}
