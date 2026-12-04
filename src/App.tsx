import { useEffect, useState } from 'react';
import {
  Plane,
  MailCheck,
  FileSpreadsheet,
  BarChart3,
} from 'lucide-react';
import { type EmailStepId, SEGMENTS, type SegmentId } from './data/welcomeData';
import { SimulatorTab } from './components/SimulatorTab';
import { StrategyTab } from './components/StrategyTab';
import { KpiTab } from './components/KpiTab';

type TabId = 'simulator' | 'strategy' | 'kpi';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('simulator');
  const [selectedSegment, setSelectedSegment] = useState<SegmentId>('default');
  const [leadSubmitted, setLeadSubmitted] = useState<boolean>(false);
  const [selectedStep, setSelectedStep] = useState<EmailStepId>(1);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [crmToast, setCrmToast] = useState<string | null>(null);

  useEffect(() => {
    if (!crmToast) return;
    const timer = setTimeout(() => setCrmToast(null), 6000);
    return () => clearTimeout(timer);
  }, [crmToast]);

  const handleSelectSegment = (seg: SegmentId, fromEmail = false) => {
    setSelectedSegment(seg);
    if (fromEmail) {
      const segLabel =
        SEGMENTS.find((s) => s.id === seg)?.label ?? seg;
      setCrmToast(
        `Тег сохранён в CRM (${segLabel}) → Письма 2 и 3 персонализированы`
      );
    }
  };

  const tabs: { id: TabId; label: string; icon: typeof MailCheck }[] = [
    {
      id: 'simulator',
      label: 'Интерактивный симулятор цепочки',
      icon: MailCheck,
    },
    {
      id: 'strategy',
      label: 'Таблица стратегии (ТЗ)',
      icon: FileSpreadsheet,
    },
    {
      id: 'kpi',
      label: 'Метрики и прогноз (KPI)',
      icon: BarChart3,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#0F172A] flex flex-col">
      {/* Top Navigation & Brand Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md no-print">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 py-3.5">
            {/* Brand */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF5A36] text-white shadow-sm shadow-[#FF5A36]/25">
                <Plane className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
                    Мой Горящий тур
                  </h1>
                  <span className="rounded-full bg-[#FFF6F3] border border-[#FF5A36]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF5A36]">
                    Welcome-цепочка • Контент-маркетолог
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Интерактивная презентация, CRM-ветвление и симулятор email-серии
                </p>
              </div>
            </div>

            {/* 3 Tabs Navigation */}
            <nav
              aria-label="Основные разделы"
              className="flex flex-wrap items-center gap-1.5"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#FF5A36] text-white shadow-sm shadow-[#FF5A36]/20'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'simulator' && (
          <SimulatorTab
            selectedSegment={selectedSegment}
            onSelectSegment={handleSelectSegment}
            leadSubmitted={leadSubmitted}
            onToggleLead={setLeadSubmitted}
            selectedStep={selectedStep}
            onSelectStep={setSelectedStep}
            previewMode={previewMode}
            onChangePreviewMode={setPreviewMode}
            crmToast={crmToast}
          />
        )}

        {activeTab === 'strategy' && (
          <StrategyTab
            selectedSegment={selectedSegment}
            onSelectSegment={(seg) => handleSelectSegment(seg, false)}
          />
        )}

        {activeTab === 'kpi' && <KpiTab />}
      </main>

      {/* Subtle Footer */}
      <footer className="border-t border-slate-200/70 bg-white/70 py-4 text-center text-xs text-slate-400 no-print">
        <div className="mx-auto max-w-7xl px-4">
          Прототип welcome-цепочки для «Мой Горящий тур» • 3 касания, 1-клик сегментация и CRM стоп-триггер
        </div>
      </footer>
    </div>
  );
}

export default App;
