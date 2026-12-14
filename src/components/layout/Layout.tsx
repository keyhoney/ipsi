import { Outlet, NavLink, Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export function Layout() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'text-indigo-600'
      : 'text-slate-600 transition hover:text-slate-900';

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[15px] font-extrabold tracking-tight text-slate-900">입시 데이터</span>
              <span className="text-[11px] font-medium text-slate-500">대학별 입시 정보 분석</span>
            </span>
          </Link>
          <nav className="flex items-center gap-1 text-sm font-semibold">
            <NavLink to="/" end className={linkClass}>
              <span className="rounded-lg px-3 py-2 hover:bg-slate-100">홈</span>
            </NavLink>
            <NavLink to="/ipsi" className={linkClass}>
              <span className="rounded-lg px-3 py-2 hover:bg-slate-100">입시 데이터</span>
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:py-12">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} 입시 데이터. 대학별 입시 정보를 데이터로 정리합니다.</p>
          <p>입시 자료는 Cloudflare R2로 안전하게 공유됩니다.</p>
        </div>
      </footer>
    </div>
  );
}
