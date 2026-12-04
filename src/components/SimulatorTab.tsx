import React from 'react';
import {
  CheckCircle2,
  Clock,
  GitBranch,
  Mail,
  Monitor,
  Smartphone,
  Sparkles,
  Ban,
  ArrowRight,
  ShieldCheck,
  Plane,
  MousePointerClick,
} from 'lucide-react';
import {
  type EmailStepId,
  SEGMENTS,
  SERVICE_BRANCH_STEPS,
  type SegmentId,
  getEmailContent,
} from '../data/welcomeData';

interface SimulatorTabProps {
  selectedSegment: SegmentId;
  onSelectSegment: (seg: SegmentId, fromEmail?: boolean) => void;
  leadSubmitted: boolean;
  onToggleLead: (val: boolean) => void;
  selectedStep: EmailStepId;
  onSelectStep: (step: EmailStepId) => void;
  previewMode: 'desktop' | 'mobile';
  onChangePreviewMode: (mode: 'desktop' | 'mobile') => void;
  crmToast: string | null;
}

export const SimulatorTab: React.FC<SimulatorTabProps> = ({
  selectedSegment,
  onSelectSegment,
  leadSubmitted,
  onToggleLead,
  selectedStep,
  onSelectStep,
  previewMode,
  onChangePreviewMode,
  crmToast,
}) => {
  const activeEmail = getEmailContent(selectedStep, selectedSegment);
  const activeSegmentObj =
    SEGMENTS.find((s) => s.id === selectedSegment) ?? SEGMENTS[0];

  const isStoppedByTrigger = leadSubmitted && selectedStep > 1;

  // Mobile inbox character length checks (standard mobile client limits: ~48 chars subject, ~75 chars preheader)
  const subjectLen = activeEmail.subject.length;
  const preheaderLen = activeEmail.preheader.length;
  const subjectOk = subjectLen <= 58;
  const preheaderOk = preheaderLen <= 85;

  const timelineSteps: {
    step: EmailStepId;
    timing: string;
    shortTitle: string;
    subtitle: string;
    dynamic: boolean;
  }[] = [
    {
      step: 1,
      timing: 'Сразу, 0 мин',
      shortTitle: 'Письмо 1: Знакомство',
      subtitle: 'Приветствие + сегментация в 1 клик',
      dynamic: false,
    },
    {
      step: 2,
      timing: 'Через 48 часов',
      shortTitle: 'Письмо 2: Польза и доверие',
      subtitle:
        selectedSegment === 'default'
          ? 'Честный разбор рынка и снятие страхов'
          : `Адаптировано: ${activeSegmentObj.shortLabel}`,
      dynamic: true,
    },
    {
      step: 3,
      timing: 'Через 5 дней',
      shortTitle: 'Письмо 3: Конверсия в подбор',
      subtitle:
        selectedSegment === 'default'
          ? 'Бесплатный подбор 3 вариантов тура'
          : `Оффер под сегмент: ${activeSegmentObj.shortLabel}`,
      dynamic: true,
    },
  ];

  const segmentationButtons = SEGMENTS.filter((s) => s.id !== 'default');

  return (
    <div className="space-y-6">
      {/* Top Interactive Controls Bar */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col gap-4">
          {/* Row 1: Segment Chips */}
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Сегмент подписчика (тег в CRM)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                <Sparkles className="h-3.5 w-3.5 text-[#FF5A36]" />
                Персонализирует Письма 2 и 3
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SEGMENTS.map((seg) => {
                const isActive = selectedSegment === seg.id;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => onSelectSegment(seg.id, false)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#FF5A36] text-white shadow-sm shadow-[#FF5A36]/25'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                    }`}
                  >
                    <span>{seg.emoji}</span>
                    <span>{seg.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: Trigger Toggle & View Mode */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
            {/* CRM Stop-Trigger Toggle */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                role="switch"
                aria-checked={leadSubmitted}
                onClick={() => onToggleLead(!leadSubmitted)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  leadSubmitted ? 'bg-[#FF5A36]' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    leadSubmitted ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
              <div
                onClick={() => onToggleLead(!leadSubmitted)}
                className="cursor-pointer select-none"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <span>Подписчик оставил заявку на подбор тура</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold uppercase ${
                      leadSubmitted
                        ? 'bg-[#FF5A36]/15 text-[#FF5A36]'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {leadSubmitted ? 'ON' : 'OFF'}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Стоп-триггер CRM: останавливает welcome-цепочку и включает сервисную ветку
                </p>
              </div>
            </div>

            {/* Preview Mode Switch */}
            <div className="inline-flex rounded-xl bg-slate-100 p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => onChangePreviewMode('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  previewMode === 'desktop'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                Desktop почтовик
              </button>
              <button
                type="button"
                onClick={() => onChangePreviewMode('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  previewMode === 'mobile'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                Mobile Inbox (390px)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CRM Toast notification when clicked inside Email 1 */}
      {crmToast && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 shadow-sm animate-fade-in"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            <span>{crmToast}</span>
          </div>
          <button
            type="button"
            onClick={() => onSelectStep(2)}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer shrink-0"
          >
            Открыть Письмо 2
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main 2-column Simulator Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive Timeline */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Схема-таймлайн цепочки
              </h2>
              <span className="text-xs font-medium text-slate-500">
                3 шага • 5 дней
              </span>
            </div>

            <div className="relative space-y-3">
              {timelineSteps.map((item, idx) => {
                const isSelected = selectedStep === item.step;
                const isCancelled = leadSubmitted && item.step > 1;

                return (
                  <div key={item.step} className="relative">
                    {idx < timelineSteps.length - 1 && (
                      <div
                        className={`absolute left-5 top-12 bottom-[-14px] w-0.5 ${
                          leadSubmitted && item.step >= 1
                            ? 'bg-slate-200 border-l border-dashed border-slate-300'
                            : 'bg-slate-200'
                        }`}
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectStep(item.step)}
                      className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer relative ${
                        isCancelled
                          ? isSelected
                            ? 'border-rose-300 bg-rose-50/70'
                            : 'border-slate-200 bg-slate-50/80 opacity-80 hover:opacity-100'
                          : isSelected
                          ? 'border-[#FF5A36] bg-[#FFF6F3] shadow-sm ring-1 ring-[#FF5A36]/20'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            isCancelled
                              ? 'bg-rose-100 text-rose-600'
                              : isSelected
                              ? 'bg-[#FF5A36] text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {isCancelled ? (
                            <Ban className="h-3.5 w-3.5" />
                          ) : (
                            item.step
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                                isCancelled
                                  ? 'text-rose-600'
                                  : isSelected
                                  ? 'text-[#FF5A36]'
                                  : 'text-slate-500'
                              }`}
                            >
                              <Clock className="h-3 w-3" />
                              {item.timing}
                            </span>

                            {isCancelled ? (
                              <span className="inline-flex items-center rounded-md bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                                Остановлено триггером CRM
                              </span>
                            ) : leadSubmitted && item.step === 1 ? (
                              <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                                Отправлено до заявки
                              </span>
                            ) : item.dynamic && selectedSegment !== 'default' ? (
                              <span className="inline-flex items-center rounded-md bg-[#FF5A36]/10 px-2 py-0.5 text-[10px] font-semibold text-[#FF5A36]">
                                Персонализировано
                              </span>
                            ) : null}
                          </div>

                          <p
                            className={`mt-1 text-sm font-bold ${
                              isCancelled
                                ? 'line-through text-slate-400'
                                : 'text-slate-900'
                            }`}
                          >
                            {item.shortTitle}
                          </p>
                          <p
                            className={`mt-0.5 text-xs ${
                              isCancelled
                                ? 'line-through text-slate-400'
                                : 'text-slate-600'
                            }`}
                          >
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Service Branch Panel (highlighted when leadSubmitted === true) */}
          <div
            className={`rounded-2xl border p-5 transition-all ${
              leadSubmitted
                ? 'border-emerald-300 bg-gradient-to-br from-emerald-50/90 to-white shadow-sm ring-1 ring-emerald-200'
                : 'border-dashed border-slate-200 bg-white/60 opacity-75'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                    leadSubmitted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <GitBranch className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Сервисная ветка CRM
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {leadSubmitted
                      ? 'Активна: подписчик оставил заявку'
                      : 'Включится автоматически при заявке'}
                  </p>
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  leadSubmitted
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {leadSubmitted ? 'Активна' : 'Ожидание'}
              </span>
            </div>

            <div className="space-y-2.5">
              {SERVICE_BRANCH_STEPS.map((srv, idx) => (
                <div
                  key={srv.id}
                  className={`rounded-xl border p-3 ${
                    leadSubmitted
                      ? 'border-emerald-200/80 bg-white'
                      : 'border-slate-200/70 bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
                    <span>
                      {idx + 1}. {srv.timing}
                    </span>
                    <span className="text-emerald-700">{srv.channel}</span>
                  </div>
                  <p className="mt-0.5 text-xs font-bold text-slate-900">
                    {srv.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                    {srv.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Column: Live Email Preview */}
        <div className="lg:col-span-7">
          {isStoppedByTrigger && (
            <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
              <div className="flex items-start gap-2.5">
                <Ban className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
                <div>
                  <p className="text-sm font-bold">
                    Письмо {selectedStep} остановлено триггером CRM
                  </p>
                  <p className="text-xs text-rose-700 mt-0.5">
                    Подписчик уже оставил заявку на подбор тура, поэтому прогревающие письма не отправляются — вместо них работает сервисная ветка.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectStep(1)}
                className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 border border-rose-200 hover:bg-rose-100/60 transition-colors cursor-pointer"
              >
                К Письму 1
              </button>
            </div>
          )}

          {/* Mobile Inbox Header + 390px Container OR Desktop Frame */}
          <div
            className={`mx-auto transition-all duration-200 ${
              previewMode === 'mobile' ? 'max-w-[390px]' : 'w-full'
            }`}
          >
            {/* Mobile Inbox Row Preview */}
            {previewMode === 'mobile' && (
              <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
                <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Входящие (Mobile 390px)
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    Ничего не обрезалось
                  </span>
                </div>

                {/* Simulated Inbox List Item */}
                <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-2.5 border border-slate-200/70">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF5A36] text-xs font-bold text-white">
                    МГ
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold text-slate-900">
                        {activeEmail.senderName}
                      </span>
                      <span className="shrink-0 text-[10px] text-slate-400">
                        10:43
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-slate-800 leading-snug">
                      {activeEmail.subject}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                      {activeEmail.preheader}
                    </p>
                  </div>
                </div>

                {/* Length indicators */}
                <div className="mt-2.5 flex flex-wrap gap-2 text-[11px]">
                  <span
                    className={`rounded-md px-2 py-0.5 font-medium ${
                      subjectOk
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    Тема: {subjectLen} симв. (OK)
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-medium ${
                      preheaderOk
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    Прехедер: {preheaderLen} симв. (OK)
                  </span>
                </div>
              </div>
            )}

            {/* Email Client Window */}
            <div
              className={`overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm ${
                isStoppedByTrigger ? 'opacity-60 grayscale-[30%]' : ''
              }`}
            >
              {/* Email Metadata Header */}
              <div className="border-b border-slate-100 bg-slate-50/70 px-4 sm:px-6 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A36]/10 px-2.5 py-0.5 text-xs font-semibold text-[#FF5A36]">
                    <Mail className="h-3.5 w-3.5" />
                    {activeEmail.timingBadge}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {activeSegmentObj.crmTag}
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex gap-2">
                    <span className="w-16 shrink-0 text-slate-400">От:</span>
                    <span className="font-medium text-slate-800">
                      {activeEmail.senderName}{' '}
                      <span className="text-slate-400">
                        &lt;{activeEmail.senderEmail}&gt;
                      </span>
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-16 shrink-0 text-slate-400">Тема:</span>
                    <span className="font-bold text-slate-900">
                      {activeEmail.subject}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-16 shrink-0 text-slate-400">Прехедер:</span>
                    <span className="text-slate-600">{activeEmail.preheader}</span>
                  </div>
                </div>
              </div>

              {/* Email Body */}
              <div className="p-4 sm:p-7 space-y-5">
                {/* Brand Header inside Email */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5A36] text-white shadow-sm">
                      <Plane className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold tracking-tight text-slate-900">
                        Мой Горящий тур
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Честный подбор туров
                      </div>
                    </div>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                    {activeEmail.heroBadge}
                  </span>
                </div>

                {/* Headline & Intro */}
                <div>
                  <h3
                    className={`font-extrabold tracking-tight text-slate-900 ${
                      previewMode === 'mobile' ? 'text-lg leading-snug' : 'text-xl sm:text-2xl leading-tight'
                    }`}
                  >
                    {activeEmail.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {activeEmail.intro}
                  </p>
                </div>

                {/* Sections */}
                {activeEmail.sections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-3">
                    {sec.heading && (
                      <h4 className="text-sm font-bold text-slate-900">
                        {sec.heading}
                      </h4>
                    )}

                    {sec.paragraphs?.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm leading-relaxed text-slate-600"
                      >
                        {p}
                      </p>
                    ))}

                    {sec.bullets && (
                      <div className="space-y-2.5">
                        {sec.bullets.map((b, bIdx) => (
                          <div
                            key={bIdx}
                            className="rounded-xl border border-slate-100 bg-[#FAF9F7] p-3.5"
                          >
                            <div className="text-sm font-bold text-slate-900">
                              {b.title}
                            </div>
                            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                              {b.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.callout && (
                      <div className="rounded-xl border border-[#FF5A36]/20 bg-[#FFF6F3] p-4">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#FF5A36]">
                          {sec.callout.label}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-slate-800">
                          {sec.callout.text}
                        </p>
                      </div>
                    )}
                  </div>
                ))}

                {/* Interactive Segmentation Buttons inside Email 1 */}
                {selectedStep === 1 && (
                  <div className="rounded-2xl border-2 border-dashed border-[#FF5A36]/35 bg-[#FFF9F7] p-4">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5A36]">
                        <MousePointerClick className="h-4 w-4" />
                        Кликните прямо здесь — сработает 1-клик сегментация:
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {segmentationButtons.map((seg) => {
                        const isChosen = selectedSegment === seg.id;
                        return (
                          <button
                            key={seg.id}
                            type="button"
                            onClick={() => onSelectSegment(seg.id, true)}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                              isChosen
                                ? 'border-[#FF5A36] bg-[#FF5A36] text-white shadow-sm'
                                : 'border-slate-200 bg-white text-slate-800 hover:border-[#FF5A36] hover:text-[#FF5A36]'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span>{seg.emoji}</span>
                              <span>{seg.label}</span>
                            </span>
                            {isChosen ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0" />
                            ) : (
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Primary CTA Button */}
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedStep === 3) {
                        onToggleLead(true);
                      }
                    }}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#FF5A36] px-6 py-3.5 text-sm font-bold text-white shadow-sm shadow-[#FF5A36]/25 hover:bg-[#e84b29] transition-colors cursor-pointer"
                  >
                    <span>{activeEmail.ctaText}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  {activeEmail.ctaSubtext && (
                    <p className="mt-2 text-xs text-slate-400">
                      {activeEmail.ctaSubtext}
                    </p>
                  )}
                </div>

                {/* P.S. */}
                {activeEmail.psText && (
                  <p className="border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
                    {activeEmail.psText}
                  </p>
                )}

                {/* Footer inside Email */}
                <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
                    Официальные цены 40+ туроператоров
                  </span>
                  <span className="underline cursor-pointer hover:text-slate-600">
                    Отписаться в 1 клик
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
