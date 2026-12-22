import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { CheatSheetSection } from '../types/quiz';

interface CheatSheetViewProps {
  sections: CheatSheetSection[];
}

export function CheatSheetView({ sections }: CheatSheetViewProps) {
  const [lectureFilter, setLectureFilter] = useState<string>('all');
  const [query, setQuery] = useState('');

  const trimmedQuery = query.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    return sections
      .filter((s) => lectureFilter === 'all' || s.lectureId === lectureFilter)
      .map((section) => {
        if (!trimmedQuery) return section;

        const formulas = section.formulas.filter((f) =>
          `${f.label} ${f.expression} ${f.note}`.toLowerCase().includes(trimmedQuery)
        );
        const tables = section.tables.filter((t) => {
          const blob = `${t.title} ${t.headers.join(' ')} ${t.rows.flat().join(' ')}`.toLowerCase();
          return blob.includes(trimmedQuery);
        });
        const traps = section.traps.filter((tr) =>
          `${tr.trap} ${tr.fact}`.toLowerCase().includes(trimmedQuery)
        );

        return { ...section, formulas, tables, traps };
      })
      .filter(
        (section) =>
          section.formulas.length > 0 ||
          section.tables.length > 0 ||
          section.traps.length > 0
      );
  }, [sections, lectureFilter, trimmedQuery]);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 px-4 py-5 sm:px-6 sm:py-6">
      {/* Search & Lecture Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas, registers, SPEC..."
            aria-label="Search cheat sheet"
            className="min-h-[42px] w-full rounded-lg border border-[#E6E2D8] bg-white pl-9 pr-9 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#64748B] hover:bg-[#FAF8F5] hover:text-[#1E293B]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setLectureFilter('all')}
            className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              lectureFilter === 'all'
                ? 'border-[#0F766E] bg-[#0F766E] text-white'
                : 'border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] hover:bg-[#F0FDFA]'
            }`}
          >
            All Lectures
          </button>
          {sections.map((sec) => (
            <button
              key={sec.lectureId}
              type="button"
              onClick={() => setLectureFilter(sec.lectureId)}
              className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                lectureFilter === sec.lectureId
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] hover:bg-[#F0FDFA]'
              }`}
            >
              {sec.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Sections */}
      {filteredSections.length === 0 ? (
        <div className="rounded-xl border border-[#E6E2D8] bg-white p-8 text-center text-sm text-[#64748B]">
          No cheat-sheet entries match “{query}”.
        </div>
      ) : (
        filteredSections.map((section) => (
          <section key={section.lectureId} className="space-y-4">
            <header className="border-b border-[#E6E2D8] pb-2">
              <div className="text-xs font-semibold text-[#0F766E]">
                {section.shortLabel} · {section.subtitle}
              </div>
              <h2 className="mt-0.5 text-lg font-semibold text-[#1E293B]">
                {section.title}
              </h2>
            </header>

            {/* Formula Strip */}
            {section.formulas.length > 0 && (
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {section.formulas.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#E6E2D8] bg-white p-3.5"
                  >
                    <div className="text-xs font-semibold text-[#475569]">{item.label}</div>
                    <div className="mt-1.5 font-mono text-sm font-semibold text-[#0F766E] break-words">
                      {item.expression}
                    </div>
                    <p className="mt-1 text-xs leading-snug text-[#64748B]">{item.note}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Reference Tables */}
            {section.tables.map((table) => (
              <div
                key={table.id}
                className="overflow-hidden rounded-xl border border-[#E6E2D8] bg-white"
              >
                <div className="border-b border-[#E6E2D8] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#1E293B]">
                  {table.title}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[460px] text-left text-xs sm:text-sm">
                    <thead className="border-b border-[#E6E2D8] text-xs font-semibold text-[#475569]">
                      <tr>
                        {table.headers.map((h) => (
                          <th key={h} className="px-4 py-2.5 whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6E2D8] text-[#1E293B]">
                      {table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="align-top">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-2.5 leading-snug tabular-nums ${
                                cIdx === 0 ? 'font-medium text-[#1E293B]' : 'text-[#475569]'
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
              </div>
            ))}

            {/* Exam Traps */}
            {section.traps.length > 0 && (
              <div className="rounded-r-xl border border-amber-200 border-l-4 border-l-[#F59E0B] bg-[#FFFBEB] p-4">
                <div className="mb-2 text-xs font-semibold text-[#92400E]">
                  Common Exam Traps
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-[#78350F] sm:text-sm">
                  {section.traps.map((tr) => (
                    <li key={tr.trap}>
                      <strong className="font-semibold text-[#92400E]">{tr.trap}:</strong>{' '}
                      {tr.fact}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))
      )}
    </div>
  );
}
