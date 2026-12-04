import React, { useState } from 'react';
import {
  BarChart3,
  Calculator,
  TrendingUp,
  Users,
  MousePointerClick,
  MailOpen,
  Sparkles,
} from 'lucide-react';
import { KPI_METRICS } from '../data/welcomeData';

export const KpiTab: React.FC = () => {
  const [subscribers, setSubscribers] = useState<number>(2000);
  const [openRate, setOpenRate] = useState<number>(45);
  const [ctr, setCtr] = useState<number>(7.5);
  const [leadCr, setLeadCr] = useState<number>(16);

  const estimatedOpens = Math.round((subscribers * openRate) / 100);
  const estimatedClicks = Math.round((subscribers * ctr) / 100);
  const estimatedLeads = Math.round((estimatedClicks * leadCr) / 100);
  const estimatedBookings = Math.round(estimatedLeads * 0.22); // 22% benchmark from KPI table
  const ctorValue = openRate > 0 ? ((ctr / openRate) * 100).toFixed(1) : '0.0';

  const handleReset = () => {
    setSubscribers(2000);
    setOpenRate(45);
    setCtr(7.5);
    setLeadCr(16);
  };

  return (
    <div className="space-y-6">
      {/* Interactive Mini-Calculator */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF6F3] text-[#FF5A36]">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Калькулятор прогноза заявок в месяц
              </h2>
              <p className="text-xs text-slate-500">
                Настройте воронку welcome-цепочки и посмотрите прогноз лидов
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="self-start sm:self-auto rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Сбросить к бенчмаркам
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Sliders */}
          <div className="lg:col-span-7 space-y-5">
            {/* Subscribers */}
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label
                  htmlFor="calc-subs"
                  className="font-semibold text-slate-700"
                >
                  Новых подписчиков в месяц
                </label>
                <span className="font-bold text-slate-900 tabular-nums">
                  {subscribers.toLocaleString('ru-RU')}
                </span>
              </div>
              <input
                id="calc-subs"
                type="range"
                min={500}
                max={15000}
                step={250}
                value={subscribers}
                onChange={(e) => setSubscribers(Number(e.target.value))}
                className="coral-slider w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>500</span>
                <span>2 000 (база)</span>
                <span>15 000</span>
              </div>
            </div>

            {/* Open Rate */}
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label
                  htmlFor="calc-or"
                  className="font-semibold text-slate-700"
                >
                  Open Rate (%)
                </label>
                <span className="font-bold text-slate-900 tabular-nums">
                  {openRate}%
                </span>
              </div>
              <input
                id="calc-or"
                type="range"
                min={15}
                max={75}
                step={1}
                value={openRate}
                onChange={(e) => setOpenRate(Number(e.target.value))}
                className="coral-slider w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>15%</span>
                <span>Бенчмарк: 42–55%</span>
                <span>75%</span>
              </div>
            </div>

            {/* CTR */}
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label
                  htmlFor="calc-ctr"
                  className="font-semibold text-slate-700"
                >
                  CTR (%)
                </label>
                <span className="font-bold text-slate-900 tabular-nums">
                  {ctr}%
                </span>
              </div>
              <input
                id="calc-ctr"
                type="range"
                min={1}
                max={20}
                step={0.5}
                value={ctr}
                onChange={(e) => setCtr(Number(e.target.value))}
                className="coral-slider w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>1%</span>
                <span>Бенчмарк: 6–10% (CTOR ~{ctorValue}%)</span>
                <span>20%</span>
              </div>
            </div>

            {/* Lead CR */}
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label
                  htmlFor="calc-cr"
                  className="font-semibold text-slate-700"
                >
                  Конверсия в заявку (%)
                </label>
                <span className="font-bold text-slate-900 tabular-nums">
                  {leadCr}%
                </span>
              </div>
              <input
                id="calc-cr"
                type="range"
                min={5}
                max={40}
                step={1}
                value={leadCr}
                onChange={(e) => setLeadCr(Number(e.target.value))}
                className="coral-slider w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>5%</span>
                <span>Бенчмарк: 12–20% от кликов</span>
                <span>40%</span>
              </div>
            </div>
          </div>

          {/* Forecast Output Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[#FF5A36]/20 bg-gradient-to-br from-[#FFF6F3] via-white to-[#FAF9F7] p-5 sm:p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-[#FF5A36]">
              Прогноз воронки за месяц
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                {estimatedLeads.toLocaleString('ru-RU')}
              </span>
              <span className="text-sm font-semibold text-slate-600">
                заявок на подбор
              </span>
            </div>

            <p className="mt-1.5 text-xs text-slate-500">
              Ориентировочно{' '}
              <span className="font-bold text-slate-800">
                ~{estimatedBookings} бронирований
              </span>{' '}
              (при конверсии продаж 22%)
            </p>

            <div className="mt-5 space-y-2.5 border-t border-slate-200/70 pt-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <Users className="h-3.5 w-3.5 text-slate-400" />
                  Подписчиков вошло в цепочку
                </span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {subscribers.toLocaleString('ru-RU')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <MailOpen className="h-3.5 w-3.5 text-slate-400" />
                  Открыли письма (OR {openRate}%)
                </span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {estimatedOpens.toLocaleString('ru-RU')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <MousePointerClick className="h-3.5 w-3.5 text-slate-400" />
                  Перешли на подбор (CTR {ctr}%)
                </span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {estimatedClicks.toLocaleString('ru-RU')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF5A36]" />
                  Расчётный CTOR
                </span>
                <span className="font-bold text-[#FF5A36] tabular-nums">
                  {ctorValue}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Benchmark Cards */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#FF5A36]" />
            <h3 className="text-base font-extrabold text-slate-900">
              Ключевые метрики оценки и бенчмарки тревел-ниши
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {KPI_METRICS.map((kpi) => (
            <div
              key={kpi.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900">
                    {kpi.name}
                  </h4>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF6F3] px-2.5 py-0.5 text-xs font-bold text-[#FF5A36] shrink-0">
                    <TrendingUp className="h-3 w-3" />
                    {kpi.benchmark}
                  </span>
                </div>

                <p className="mt-2 text-xs font-medium text-slate-500">
                  {kpi.description}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-slate-700">
                  {kpi.whyItMatters}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] font-semibold text-emerald-700">
                Цель: {kpi.goodRange}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
