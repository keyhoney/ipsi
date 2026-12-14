import { Download, File, FileImage, FileSpreadsheet, FileText } from 'lucide-react';
import type { AdmissionFile } from '../lib/posts';
import { getR2PublicUrl, getFileTypeLabel } from '../../../lib/r2';

interface AdmissionFileListProps {
  files: AdmissionFile[];
}

function FileIcon({ type, url }: { type: string; url: string }) {
  const label = getFileTypeLabel(url);
  if (type === 'pdf' || label === 'PDF') return <FileText className="h-5 w-5 shrink-0 text-rose-500" />;
  if (type === 'image' || label === '이미지') return <FileImage className="h-5 w-5 shrink-0 text-sky-500" />;
  if (type === 'excel') return <FileSpreadsheet className="h-5 w-5 shrink-0 text-emerald-500" />;
  return <File className="h-5 w-5 shrink-0 text-slate-400" />;
}

export function AdmissionFileList({ files }: AdmissionFileListProps) {
  if (!files || files.length === 0) return null;

  return (
    <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-1 text-base font-bold text-slate-900">첨부 자료</h3>
      <p className="mb-4 text-sm text-slate-500">입시 결과 원본 자료를 내려받을 수 있습니다.</p>
      <ul className="space-y-2">
        {files.map((file, idx) => {
          const href = file.url.startsWith('http') ? file.url : getR2PublicUrl(file.url);
          return (
            <li key={idx}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm transition hover:border-indigo-200 hover:bg-indigo-50/50"
              >
                <FileIcon type={file.type} url={file.url} />
                <span className="flex-1 truncate font-medium text-slate-800">{file.name}</span>
                <span className="rounded-md bg-white px-2 py-0.5 text-xs font-medium text-slate-500 ring-1 ring-inset ring-slate-200">
                  {getFileTypeLabel(file.name)}
                </span>
                <Download className="h-4 w-4 text-slate-400" />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
