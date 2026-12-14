interface ComparisonTableProps {
  columns: string[];
  rows: Array<Array<string | number>>;
  caption?: string;
}

export function ComparisonTable({ columns, rows, caption }: ComparisonTableProps) {
  return (
    <figure className="not-prose my-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {caption && (
        <figcaption className="border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-600">
          {caption}
        </figcaption>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead>
            <tr className="bg-indigo-50/70 text-slate-700">
              {columns.map((column) => (
                <th key={column} className="whitespace-nowrap px-4 py-3 font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="transition hover:bg-slate-50">
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`whitespace-nowrap px-4 py-3 ${
                      cellIndex === 0 ? 'font-medium text-slate-900' : 'text-slate-600'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
