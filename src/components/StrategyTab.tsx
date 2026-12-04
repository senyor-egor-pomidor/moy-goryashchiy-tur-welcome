import React, { useState } from 'react';
import {
  Check,
  Copy,
  Printer,
  Building2,
  GitBranch,
  FileSpreadsheet,
} from 'lucide-react';
import {
  BRANCHING_LOGIC,
  COMPANY_ASSUMPTIONS,
  SEGMENTS,
  type SegmentId,
  getEmailContent,
} from '../data/welcomeData';

interface StrategyTabProps {
  selectedSegment: SegmentId;
  onSelectSegment: (seg: SegmentId) => void;
}

export const StrategyTab: React.FC<StrategyTabProps> = ({
  selectedSegment,
  onSelectSegment,
}) => {
  const [copied, setCopied] = useState(false);

  const email1 = getEmailContent(1, selectedSegment);
  const email2 = getEmailContent(2, selectedSegment);
  const email3 = getEmailContent(3, selectedSegment);

  const activeSegmentObj =
    SEGMENTS.find((s) => s.id === selectedSegment) ?? SEGMENTS[0];

  const rows = [
    {
      step: 'Письмо 1',
      timing: email1.timing,
      goal: email1.goal,
      subject: email1.subject,
      preheader: email1.preheader,
      summary:
        'Приветствие, фиксация ценности рассылки без спама (40+ туроператоров, честные разборы отелей), 4 кликабельные кнопки сегментации интересов в 1 клик.',
      cta: 'Выбор формата отдыха (4 кнопки) / Перейти к горящим турам',
    },
    {
      step: 'Письмо 2',
      timing: email2.timing,
      goal: email2.goal,
      subject: email2.subject,
      preheader: email2.preheader,
      summary: `${email2.headline}. ${email2.intro}`,
      cta: email2.ctaText,
    },
    {
      step: 'Письмо 3',
      timing: email3.timing,
      goal: email3.goal,
      subject: email3.subject,
      preheader: email3.preheader,
      summary: `${email3.headline}. ${email3.intro}`,
      cta: email3.ctaText,
    },
  ];

  const handleCopyStructure = async () => {
    const text = [
      `WELCOME-ЦЕПОЧКА «МОЙ ГОРЯЩИЙ ТУР» (Сегмент: ${activeSegmentObj.label})`,
      '',
      ...rows.map(
        (r) =>
          `${r.step} (${r.timing})\nЦель: ${r.goal}\nТема: ${r.subject}\nПрехедер: ${r.preheader}\nСодержание: ${r.summary}\nОсновной CTA: ${r.cta}\n`
      ),
      'ДОПУЩЕНИЯ О КОМПАНИИ:',
      ...COMPANY_ASSUMPTIONS.map((a) => `- ${a.title}: ${a.text}`),
      '',
      'ЛОГИКА ВЕТВЛЕНИЯ ПРИ ЗАЯВКЕ:',
      ...BRANCHING_LOGIC.map((b) => `- ${b.title}: ${b.text}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm print-full">
        <div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-[#FF5A36]" />
            <h2 className="text-lg font-extrabold text-slate-900">
              Сводная таблица стратегии (ТЗ)
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Архитектура welcome-серии на 3 касания с динамической подстройкой под сегмент:{' '}
            <span className="font-semibold text-slate-900">
              {activeSegmentObj.emoji} {activeSegmentObj.label}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 no-print">
          <button
            type="button"
            onClick={handleCopyStructure}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                <span className="text-emerald-700">Скопировано!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-slate-500" />
                <span>Копировать структуру</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A36] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#FF5A36]/20 hover:bg-[#e84b29] transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Печать / PDF</span>
          </button>
        </div>
      </div>

      {/* Segment Switcher inside Strategy Tab */}
      <div className="flex flex-wrap items-center gap-2 no-print">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
          Вариант контента в таблице:
        </span>
        {SEGMENTS.map((seg) => {
          const active = selectedSegment === seg.id;
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => onSelectSegment(seg.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{seg.emoji}</span>
              <span>{seg.label}</span>
            </button>
          );
        })}
      </div>

      {/* Strategy Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm print-full">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4 w-28">Письмо</th>
                <th className="py-3.5 px-4 w-32">Тайминг</th>
                <th className="py-3.5 px-4 w-52">Цель</th>
                <th className="py-3.5 px-4 w-56">Тема и прехедер</th>
                <th className="py-3.5 px-4">Содержание</th>
                <th className="py-3.5 px-4 w-48">Основной CTA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {rows.map((row, idx) => (
                <tr key={row.step} className="align-top hover:bg-slate-50/50">
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFF6F3] px-2.5 py-1 text-xs font-bold text-[#FF5A36]">
                      {idx + 1}. {row.step}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-xs font-semibold text-slate-700">
                    {row.timing}
                  </td>
                  <td className="py-4 px-4 text-xs leading-relaxed text-slate-600">
                    {row.goal}
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-xs font-bold text-slate-900">
                      {row.subject}
                    </div>
                    <div className="mt-1 text-xs text-slate-500 leading-snug">
                      {row.preheader}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-xs leading-relaxed text-slate-600">
                    {row.summary}
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-block rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800">
                      {row.cta}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assumptions & Branching Logic */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Assumptions */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm print-full">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF6F3] text-[#FF5A36]">
              <Building2 className="h-4 w-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Допущения о компании
            </h3>
          </div>
          <div className="space-y-3.5">
            {COMPANY_ASSUMPTIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-100 bg-[#FAF9F7] p-3.5"
              >
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-900">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Branching Logic */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm print-full">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <GitBranch className="h-4 w-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Логика ветвления при заявке
            </h3>
          </div>
          <div className="space-y-3.5">
            {BRANCHING_LOGIC.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-100 bg-[#FAF9F7] p-3.5"
              >
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-900">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
