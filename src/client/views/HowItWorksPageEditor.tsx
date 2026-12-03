import React, { useState, useContext, memo } from 'react';
import {
  Save, Upload, Plus, Trash2, ChevronDown, ChevronRight,
  ArrowUp, ArrowDown, RefreshCw, CheckCircle, ExternalLink,
  Globe, Copy, Image as ImgIcon, ShoppingBag, Factory,
  LayoutTemplate, RotateCcw,
} from 'lucide-react';
import { HowItWorksPageContent, StepItem } from '../../../../src/types';
import {
  DEFAULT_HOW_IT_WORKS_PAGE,
  BUYER_STEPS,
  PRODUCER_STEPS,
} from '../../../../src/data/translations';

const LOCALES = ['AZ', 'EN', 'TR', 'RU', 'AR', 'ES'] as const;
type LocaleCode = typeof LOCALES[number];

const LangContext = React.createContext<LocaleCode | 'ALL'>('AZ');

interface LocFieldProps {
  label: string;
  hint?: string;
  value?: any;
  onValueChange: (val: Record<string, string>) => void;
  multi?: boolean;
  rows?: number;
  placeholder?: string;
}

const LocField: React.FC<LocFieldProps> = memo(({
  label,
  hint,
  value,
  onValueChange,
  multi = false,
  rows = 2,
  placeholder = '',
}) => {
  const selectedLang = useContext(LangContext);
  const [forceShowAll, setForceShowAll] = useState(false);
  const valMap: Record<string, string> =
    typeof value === 'object' && value !== null ? value : { AZ: String(value || '') };

  const handleChange = (locale: string, text: string) => {
    onValueChange({ ...valMap, [locale]: text });
  };

  const isAll = selectedLang === 'ALL' || forceShowAll;

  return (
    <div className="bg-white border border-slate-200/90 rounded-md p-3 space-y-2 shadow-2xs">
      <div className="flex items-center justify-between pb-1 border-b border-slate-100 gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-800">{label}</span>
          {hint && <span className="text-[10px] text-slate-400">{hint}</span>}
          <div className="flex items-center gap-1">
            {LOCALES.map(l => (
              <span
                key={l}
                className={`text-[9px] px-1 py-0.5 rounded font-mono ${
                  valMap[l]?.trim()
                    ? 'bg-emerald-50 text-emerald-700 font-semibold'
                    : 'bg-slate-100 text-slate-400'
                }`}
                title={`${l}: ${valMap[l] ? 'Doldurulub' : 'Boş'}`}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
        {selectedLang !== 'ALL' && (
          <button
            type="button"
            onClick={() => setForceShowAll(prev => !prev)}
            className="text-[10px] text-slate-500 hover:text-[#0f3156] font-medium flex items-center gap-1 cursor-pointer shrink-0"
          >
            <Globe className="w-3 h-3" />
            {forceShowAll ? 'Tək Dilə Qayıt' : 'Bütün Dillər'}
          </button>
        )}
      </div>

      {isAll ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
          {LOCALES.map(loc => (
            <div key={loc} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-500 font-mono">{loc}</span>
                <span className="text-[9px] text-slate-400 font-mono">{(valMap[loc] || '').length}c</span>
              </div>
              {multi ? (
                <textarea
                  value={valMap[loc] || ''}
                  onChange={e => handleChange(loc, e.target.value)}
                  rows={rows}
                  placeholder={placeholder || `${loc} dilində daxil edin...`}
                  className="w-full text-xs bg-slate-50/70 border border-slate-200 rounded px-2.5 py-1.5 focus:outline-none focus:bg-white focus:border-[#0f3156] resize-y"
                />
              ) : (
                <input
                  type="text"
                  value={valMap[loc] || ''}
                  onChange={e => handleChange(loc, e.target.value)}
                  placeholder={placeholder || `${loc} dilində daxil edin...`}
                  className="w-full h-8 text-xs bg-slate-50/70 border border-slate-200 rounded px-2.5 focus:outline-none focus:bg-white focus:border-[#0f3156]"
                />
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="pt-0.5">
          {multi ? (
            <textarea
              value={valMap[selectedLang] || ''}
              onChange={e => handleChange(selectedLang, e.target.value)}
              rows={rows}
              placeholder={placeholder || `${selectedLang} dilində daxil edin...`}
              className="w-full text-xs bg-slate-50/70 border border-slate-200 rounded px-2.5 py-1.5 focus:outline-none focus:bg-white focus:border-[#0f3156] resize-y"
            />
          ) : (
            <input
              type="text"
              value={valMap[selectedLang] || ''}
              onChange={e => handleChange(selectedLang, e.target.value)}
              placeholder={placeholder || `${selectedLang} dilində daxil edin...`}
              className="w-full h-8 text-xs bg-slate-50/70 border border-slate-200 rounded px-2.5 focus:outline-none focus:bg-white focus:border-[#0f3156]"
            />
          )}
        </div>
      )}
    </div>
  );
});

const ImageCard: React.FC<{
  label: string;
  imgKey: string;
  imageUrl: string;
  uploading: string | null;
  onUrlChange: (url: string) => void;
  onTriggerUpload: (key: string) => void;
}> = ({ label, imgKey, imageUrl, uploading, onUrlChange, onTriggerUpload }) => (
  <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2.5 shadow-2xs">
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <ImgIcon className="w-4 h-4 text-[#0f3156]" />
        <span className="text-xs font-bold text-slate-800">{label}</span>
      </div>
      <button
        type="button"
        onClick={() => onTriggerUpload(imgKey)}
        disabled={Boolean(uploading)}
        className="flex items-center gap-1.5 h-7 px-2.5 bg-[#0f3156] hover:bg-[#081c33] text-white text-[11px] font-bold rounded cursor-pointer disabled:opacity-50"
      >
        {uploading === imgKey ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
        {uploading === imgKey ? 'Yüklənir...' : 'Şəkil Yüklə'}
      </button>
    </div>
    {imageUrl && (
      <div className="w-full h-36 rounded-md overflow-hidden border border-slate-200 bg-slate-100">
        <img src={imageUrl} alt={label} className="w-full h-full object-cover" />
      </div>
    )}
    <input
      type="text"
      value={imageUrl}
      onChange={e => onUrlChange(e.target.value)}
      placeholder="https://... və ya /uploads/azexbuy/..."
      className="w-full h-8 text-xs bg-slate-50 border border-slate-200 rounded px-2.5 focus:outline-none focus:bg-white focus:border-[#0f3156]"
    />
  </div>
);

function normalizeLoc(obj?: Record<string, any>) {
  return {
    AZ: obj?.AZ || '',
    EN: obj?.EN || '',
    TR: obj?.TR || '',
    RU: obj?.RU || '',
    AR: obj?.AR || '',
    ES: obj?.ES || '',
  };
}

function cloneSteps(steps: StepItem[]): StepItem[] {
  return steps.map((s, idx) => ({
    number: idx + 1,
    sla: s.sla || '',
    authority: s.authority || '',
    title: normalizeLoc(s.title),
    detailTitle: normalizeLoc(s.detailTitle),
    description: normalizeLoc(s.description),
    deliverable: normalizeLoc(s.deliverable),
    clientAction: s.clientAction ? normalizeLoc(s.clientAction) : undefined,
    nextStepText: s.nextStepText ? normalizeLoc(s.nextStepText) : undefined,
  }));
}

function createEmptyStep(num: number): StepItem {
  const emptyLoc = { AZ: '', EN: '', TR: '', RU: '', AR: '', ES: '' };
  return {
    number: num,
    title: { ...emptyLoc, AZ: `Yeni addım ${num}`, EN: `New step ${num}` },
    detailTitle: { ...emptyLoc },
    description: { ...emptyLoc },
    deliverable: { ...emptyLoc },
    clientAction: { ...emptyLoc },
    nextStepText: { ...emptyLoc },
    sla: '',
    authority: '',
  };
}

export interface HowItWorksPageEditorProps {
  pageData: HowItWorksPageContent;
  buyerSteps: StepItem[];
  producerSteps: StepItem[];
  images: Record<string, string>;
  locData: Record<string, Record<string, string>>;
  onChangePage: (updated: HowItWorksPageContent) => void;
  onChangeBuyerSteps: (steps: StepItem[]) => void;
  onChangeProducerSteps: (steps: StepItem[]) => void;
  onUpdateImgUrl: (key: string, url: string) => void;
  onLocChange: (loc: string, key: string, value: string) => void;
  onSaveAll: (override?: {
    how_it_works_page?: HowItWorksPageContent;
    buyer_steps?: StepItem[];
    producer_steps?: StepItem[];
  }) => Promise<void>;
  saving: boolean;
  saved: boolean;
  onTriggerUpload: (key: string) => void;
  uploading: string | null;
}

export const HowItWorksPageEditor: React.FC<HowItWorksPageEditorProps> = ({
  pageData,
  buyerSteps,
  producerSteps,
  images,
  locData,
  onChangePage,
  onChangeBuyerSteps,
  onChangeProducerSteps,
  onUpdateImgUrl,
  onLocChange,
  onSaveAll,
  saving,
  saved,
  onTriggerUpload,
  uploading,
}) => {
  const [selectedLang, setSelectedLang] = useState<LocaleCode | 'ALL'>('AZ');
  const [activeTab, setActiveTab] = useState<'general' | 'buyers' | 'sellers'>('buyers');
  const [expandedStepKey, setExpandedStepKey] = useState<string | null>('buyer-0');

  const mergedPage: HowItWorksPageContent = {
    hero: { ...DEFAULT_HOW_IT_WORKS_PAGE.hero, ...(pageData?.hero || {}) },
    section: { ...DEFAULT_HOW_IT_WORKS_PAGE.section, ...(pageData?.section || {}) },
    labels: { ...DEFAULT_HOW_IT_WORKS_PAGE.labels, ...(pageData?.labels || {}) },
    buyersColumn: { ...DEFAULT_HOW_IT_WORKS_PAGE.buyersColumn, ...(pageData?.buyersColumn || {}) },
    sellersColumn: { ...DEFAULT_HOW_IT_WORKS_PAGE.sellersColumn, ...(pageData?.sellersColumn || {}) },
    allowEmptySteps: true,
  };

  const updateSectionField = <K extends keyof HowItWorksPageContent>(
    sectionKey: K,
    field: string,
    val: any
  ) => {
    const updated: HowItWorksPageContent = {
      ...mergedPage,
      [sectionKey]: {
        ...(mergedPage[sectionKey] as any),
        [field]: val,
      },
      allowEmptySteps: true,
    };
    onChangePage(updated);
  };

  const renderStepsManager = (
    track: 'buyer' | 'seller',
    steps: StepItem[],
    onUpdateSteps: (next: StepItem[]) => void,
    defaultSteps: StepItem[]
  ) => {
    const isBuyer = track === 'buyer';
    const accentBtn = isBuyer
      ? 'bg-[#0f3156] hover:bg-[#081c33]'
      : 'bg-emerald-700 hover:bg-emerald-800';
    const badgeCls = isBuyer
      ? 'bg-[#0f3156]/10 text-[#0f3156] border-[#0f3156]/20'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200';

    const handleAddStep = () => {
      const next = [...steps, createEmptyStep(steps.length + 1)];
      onUpdateSteps(next);
      setExpandedStepKey(`${track}-${next.length - 1}`);
    };

    const handleDeleteStep = (idx: number) => {
      if (!confirm(`Addım ${String(idx + 1).padStart(2, '0')} silinsin?`)) return;
      const next = steps
        .filter((_, i) => i !== idx)
        .map((s, i) => ({ ...s, number: i + 1 }));
      onUpdateSteps(next);
      if (expandedStepKey === `${track}-${idx}`) setExpandedStepKey(null);
    };

    const handleMoveStep = (idx: number, dir: -1 | 1) => {
      const target = idx + dir;
      if (target < 0 || target >= steps.length) return;
      const next = [...steps];
      const temp = next[idx];
      next[idx] = next[target];
      next[target] = temp;
      const renumbered = next.map((s, i) => ({ ...s, number: i + 1 }));
      onUpdateSteps(renumbered);
      setExpandedStepKey(`${track}-${target}`);
    };

    const handleDuplicateStep = (idx: number) => {
      const copy: StepItem = JSON.parse(JSON.stringify(steps[idx]));
      const next = [
        ...steps.slice(0, idx + 1),
        copy,
        ...steps.slice(idx + 1),
      ].map((s, i) => ({ ...s, number: i + 1 }));
      onUpdateSteps(next);
      setExpandedStepKey(`${track}-${idx + 1}`);
    };

    const handleUpdateStepField = (idx: number, field: keyof StepItem, val: any) => {
      const next = [...steps];
      next[idx] = { ...next[idx], [field]: val };
      onUpdateSteps(next);
    };

    const handleResetDefaults = () => {
      if (!confirm('Standart addımlar bərpa edilsin? Mövcud siyahı yenilənəcək.')) return;
      onUpdateSteps(cloneSteps(defaultSteps));
      setExpandedStepKey(`${track}-0`);
    };

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100/90 px-3.5 py-2.5 rounded-lg border border-slate-200">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-800">
              {isBuyer ? 'Alıcı Prosesi Addımları' : 'Satıcı / İstehsalçı Prosesi Addımları'}
            </span>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${badgeCls}`}>
              {steps.length} addım
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="flex items-center gap-1 h-8 px-2.5 bg-white hover:bg-slate-50 text-slate-600 border border-slate-300 text-xs font-semibold rounded cursor-pointer"
              title="Standart addımları bərpa et"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Standartı Yüklə
            </button>
            <button
              type="button"
              onClick={handleAddStep}
              className={`flex items-center gap-1.5 h-8 px-3 ${accentBtn} text-white text-xs font-bold rounded cursor-pointer shadow-2xs`}
            >
              <Plus className="w-3.5 h-3.5" /> Yeni Addım Əlavə Et
            </button>
          </div>
        </div>

        {steps.length === 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-xs text-amber-800 flex flex-wrap items-center justify-between gap-2">
            <span>Hazırda bu bölmədə heç bir addım yoxdur. Yeni addım əlavə edə və ya standart addımları yükləyə bilərsiniz.</span>
            <button
              type="button"
              onClick={handleAddStep}
              className={`px-3 py-1.5 ${accentBtn} text-white text-xs font-bold rounded cursor-pointer`}
            >
              + İlk Addımı Əlavə Et
            </button>
          </div>
        )}

        <div className="space-y-2.5">
          {steps.map((step, idx) => {
            const key = `${track}-${idx}`;
            const isOpen = expandedStepKey === key;
            const previewLang = selectedLang === 'ALL' ? 'AZ' : selectedLang;
            const stepTitle =
              (step.title as any)?.[previewLang] ||
              step.title?.AZ ||
              step.title?.EN ||
              `Addım ${idx + 1}`;
            const stepDesc =
              (step.description as any)?.[previewLang] ||
              step.description?.AZ ||
              step.description?.EN ||
              '';

            return (
              <div
                key={key}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-2xs"
              >
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-50/70 hover:bg-slate-100/70 transition-colors gap-2">
                  <button
                    type="button"
                    onClick={() => setExpandedStepKey(isOpen ? null : key)}
                    className="flex-1 flex items-center gap-2.5 text-left cursor-pointer min-w-0"
                  >
                    <span className={`w-7 h-7 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                      isBuyer ? 'bg-[#0f3156] text-white' : 'bg-emerald-700 text-white'
                    }`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {String(idx + 1).padStart(2, '0')}. {stepTitle}
                      </div>
                      {stepDesc && !isOpen && (
                        <div className="text-[11px] text-slate-500 truncate mt-0.5">
                          {stepDesc}
                        </div>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMoveStep(idx, -1)}
                      title="Yuxarı qaldır"
                      className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-white rounded disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === steps.length - 1}
                      onClick={() => handleMoveStep(idx, 1)}
                      title="Aşağı endir"
                      className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-white rounded disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDuplicateStep(idx)}
                      title="Kopyala"
                      className="p-1.5 text-slate-400 hover:text-[#0f3156] hover:bg-white rounded cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteStep(idx)}
                      title="Addımı sil"
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedStepKey(isOpen ? null : key)}
                      className="p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="p-4 border-t border-slate-200 bg-slate-50/40 space-y-3">
                    <LocField
                      label="Addım Başlığı"
                      hint="Məs: Təchizatçıları tapırıq"
                      value={step.title}
                      onValueChange={val => handleUpdateStepField(idx, 'title', val)}
                    />
                    <LocField
                      label="Addım Açıqlaması"
                      hint="Kart açıq və bağlı halda görünən əsas mətn"
                      value={step.description}
                      multi
                      rows={3}
                      onValueChange={val => handleUpdateStepField(idx, 'description', val)}
                    />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      <LocField
                        label="AZEXBUY nə edir? (Detal Başlığı)"
                        hint="Məs: Addım 1: Milli İstehsal Klasterlərindən..."
                        value={step.detailTitle}
                        multi
                        rows={2}
                        onValueChange={val => handleUpdateStepField(idx, 'detailTitle', val)}
                      />
                      <LocField
                        label="Gözlənilən nəticə (Çatdırılacaq)"
                        hint="Məs: Uyğunlaşdırılmış İstehsal Gücü Matrisi"
                        value={step.deliverable}
                        multi
                        rows={2}
                        onValueChange={val => handleUpdateStepField(idx, 'deliverable', val)}
                      />
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      <LocField
                        label="Müştəri nə təqdim etməlidir? (Opsional)"
                        hint="Doldurularsa əlavə qutu kimi göstərilir"
                        value={step.clientAction || {}}
                        multi
                        rows={2}
                        onValueChange={val => handleUpdateStepField(idx, 'clientAction', val)}
                      />
                      <LocField
                        label="Növbəti mərhələ mətni (Opsional)"
                        hint="Boş qalsa avtomatik növbəti addımın başlığı görünür"
                        value={step.nextStepText || {}}
                        onValueChange={val => handleUpdateStepField(idx, 'nextStepText', val)}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-white border border-slate-200 rounded-md p-3">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase font-mono mb-1">
                          SLA (Ana səhifə detallarında)
                        </label>
                        <input
                          type="text"
                          value={step.sla || ''}
                          onChange={e => handleUpdateStepField(idx, 'sla', e.target.value)}
                          placeholder="Məs: 12–24 Hours"
                          className="w-full h-8 text-xs bg-slate-50 border border-slate-200 rounded px-2.5 focus:outline-none focus:bg-white focus:border-[#0f3156]"
                        />
                      </div>
                      <div className="bg-white border border-slate-200 rounded-md p-3">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase font-mono mb-1">
                          Səlahiyyətli Qurum / Bölmə
                        </label>
                        <input
                          type="text"
                          value={step.authority || ''}
                          onChange={e => handleUpdateStepField(idx, 'authority', e.target.value)}
                          placeholder="Məs: National Producer Registry Division"
                          className="w-full h-8 text-xs bg-slate-50 border border-slate-200 rounded px-2.5 focus:outline-none focus:bg-white focus:border-[#0f3156]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderHomeLocField = (label: string, strKey: string, multi = false) => {
    const valMap: Record<string, string> = {};
    for (const l of LOCALES) {
      valMap[l] = locData[l]?.[strKey] || '';
    }
    return (
      <LocField
        label={label}
        value={valMap}
        multi={multi}
        onValueChange={nextMap => {
          for (const l of LOCALES) {
            if ((nextMap[l] ?? '') !== (valMap[l] ?? '')) {
              onLocChange(l, strKey, nextMap[l] ?? '');
            }
          }
        }}
      />
    );
  };

  return (
    <LangContext.Provider value={selectedLang}>
      <div className="space-y-4">
        {/* Header Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-extrabold text-slate-900">
                  Necə İşləyir Səhifəsi Tam Redaktoru (/#/how-it-works)
                </h2>
                <a
                  href="/#/how-it-works"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[#0f3156] hover:underline font-medium"
                >
                  Saytda Aç <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Hero, bölmə başlıqları, etiketlər, Alıcı və Satıcı addımlarını dinamik əlavə edib-silin, sıralayın və bütün dillərdə redaktə edin.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSaveAll({ how_it_works_page: mergedPage, buyer_steps: buyerSteps, producer_steps: producerSteps })}
              disabled={saving}
              className="flex items-center gap-1.5 h-9 px-4 bg-[#0f3156] hover:bg-[#081c33] text-white text-xs font-bold rounded-md cursor-pointer shadow-xs disabled:opacity-60"
            >
              {saving ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : saved ? (
                <CheckCircle className="w-3.5 h-3.5 text-emerald-300" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              {saving ? 'Yadda saxlanır...' : saved ? 'Yadda Saxlanıldı' : 'Bütün Dəyişiklikləri Saxla'}
            </button>
          </div>

          {/* Language Switcher + Sub-tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1 flex-wrap">
              <button
                type="button"
                onClick={() => setActiveTab('general')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  activeTab === 'general'
                    ? 'bg-[#0f3156] text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <LayoutTemplate className="w-3.5 h-3.5" /> Hero & Etiketlər
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('buyers')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  activeTab === 'buyers'
                    ? 'bg-[#0f3156] text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Alıcılar ({buyerSteps.length} addım)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('sellers')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  activeTab === 'sellers'
                    ? 'bg-emerald-700 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Factory className="w-3.5 h-3.5" /> Satıcılar ({producerSteps.length} addım)
              </button>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-md">
              <Globe className="w-3.5 h-3.5 text-slate-400 mx-1" />
              {LOCALES.map(l => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setSelectedLang(l)}
                  className={`px-2 py-1 text-[11px] font-bold rounded cursor-pointer transition-colors ${
                    selectedLang === l
                      ? 'bg-white text-[#0f3156] shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {l}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSelectedLang('ALL')}
                className={`px-2 py-1 text-[11px] font-bold rounded cursor-pointer transition-colors ${
                  selectedLang === 'ALL'
                    ? 'bg-white text-[#0f3156] shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Hamısı
              </button>
            </div>
          </div>
        </div>

        {/* ── TAB 1: HERO, SECTION HEADING, LABELS & HOME STRINGS ── */}
        {activeTab === 'general' && (
          <div className="space-y-4">
            <div className="bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider rounded">
              Hero Banner Bölməsi
            </div>
            <ImageCard
              label="Necə İşləyir Hero Arxa Fon Görseli"
              imgKey="HOW_IT_WORKS_HERO_IMAGE"
              imageUrl={images['HOW_IT_WORKS_HERO_IMAGE'] || mergedPage.hero.image || ''}
              uploading={uploading}
              onUrlChange={url => {
                onUpdateImgUrl('HOW_IT_WORKS_HERO_IMAGE', url);
                updateSectionField('hero', 'image', url);
              }}
              onTriggerUpload={onTriggerUpload}
            />
            <LocField
              label="Hero Başlığı"
              value={mergedPage.hero.title}
              onValueChange={val => updateSectionField('hero', 'title', val)}
            />
            <LocField
              label="Hero Alt Başlığı"
              value={mergedPage.hero.subtitle}
              multi
              onValueChange={val => updateSectionField('hero', 'subtitle', val)}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <LocField
                label="Hero Alıcı Butonu (RFQ)"
                value={mergedPage.hero.ctaBuyerBtn}
                onValueChange={val => updateSectionField('hero', 'ctaBuyerBtn', val)}
              />
              <LocField
                label="Hero İstehsalçı Butonu"
                value={mergedPage.hero.ctaProducerBtn}
                onValueChange={val => updateSectionField('hero', 'ctaProducerBtn', val)}
              />
            </div>

            <div className="bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider rounded mt-2">
              Əsas Bölmə Başlığı (Mərhələlər Üstü)
            </div>
            <LocField
              label="Bölmə Başlığı"
              hint="Məs: AZEXBUY ilə necə işləyir?"
              value={mergedPage.section.title}
              onValueChange={val => updateSectionField('section', 'title', val)}
            />
            <LocField
              label="Bölmə Alt Başlığı"
              value={mergedPage.section.subtitle}
              multi
              onValueChange={val => updateSectionField('section', 'subtitle', val)}
            />

            <div className="bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider rounded mt-2">
              Addım Kartı Etiketləri (Bütün Addımlarda İstifadə Olunur)
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <LocField
                label='"AZEXBUY nə edir?" Etiketi'
                value={mergedPage.labels.azexbuyDoes}
                onValueChange={val => updateSectionField('labels', 'azexbuyDoes', val)}
              />
              <LocField
                label='"Gözlənilən nəticə" Etiketi'
                value={mergedPage.labels.expectedResult}
                onValueChange={val => updateSectionField('labels', 'expectedResult', val)}
              />
              <LocField
                label='"Müştəri nə təqdim etməlidir?" Etiketi'
                value={mergedPage.labels.clientProvides}
                onValueChange={val => updateSectionField('labels', 'clientProvides', val)}
              />
              <LocField
                label='"Növbəti mərhələ" Etiketi'
                value={mergedPage.labels.nextStep}
                onValueChange={val => updateSectionField('labels', 'nextStep', val)}
              />
              <LocField
                label='Addım Sayı Sözü'
                hint="Məs: mərhələ / steps"
                value={mergedPage.labels.stepsCountSuffix}
                onValueChange={val => updateSectionField('labels', 'stepsCountSuffix', val)}
              />
            </div>

            <div className="bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider rounded mt-2">
              Ana Səhifə "Necə İşləyir" Bölməsi Mətnləri
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {renderHomeLocField('Ana Səhifə Başlığı', 'howItWorks.heading')}
              {renderHomeLocField('Ana Səhifə Alt Başlığı', 'howItWorks.subheading', true)}
              {renderHomeLocField('"Tam Prosesə Bax" Butonu', 'howItWorks.seeFullProcess')}
              {renderHomeLocField('Alıcılar Etiketi', 'howItWorks.forBuyersLabel')}
              {renderHomeLocField('İstehsalçılar Etiketi', 'howItWorks.forProducersLabel')}
              {renderHomeLocField('İpucu Mətni', 'howItWorks.clickStepHint', true)}
            </div>
          </div>
        )}

        {/* ── TAB 2: BUYERS COLUMN & STEPS ── */}
        {activeTab === 'buyers' && (
          <div className="space-y-4">
            <div className="bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider rounded">
              Alıcılar Sütunu Başlıq & Görsəl
            </div>
            <ImageCard
              label="Alıcılar Sütunu Görseli"
              imgKey="HOW_IT_WORKS_BUYERS_IMAGE"
              imageUrl={images['HOW_IT_WORKS_BUYERS_IMAGE'] || mergedPage.buyersColumn.image || ''}
              uploading={uploading}
              onUrlChange={url => {
                onUpdateImgUrl('HOW_IT_WORKS_BUYERS_IMAGE', url);
                updateSectionField('buyersColumn', 'image', url);
              }}
              onTriggerUpload={onTriggerUpload}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <LocField
                label="Sütun Etiketi"
                hint="Məs: ALICILAR ÜÇÜN"
                value={mergedPage.buyersColumn.label}
                onValueChange={val => updateSectionField('buyersColumn', 'label', val)}
              />
              <LocField
                label="Sütun Açıqlaması"
                value={mergedPage.buyersColumn.desc}
                multi
                onValueChange={val => updateSectionField('buyersColumn', 'desc', val)}
              />
            </div>

            {renderStepsManager('buyer', buyerSteps, onChangeBuyerSteps, BUYER_STEPS)}

            <div className="bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider rounded mt-2">
              Alıcılar Alt CTA Kartı
            </div>
            <LocField
              label="CTA Başlığı"
              value={mergedPage.buyersColumn.ctaTitle}
              onValueChange={val => updateSectionField('buyersColumn', 'ctaTitle', val)}
            />
            <LocField
              label="CTA Açıqlaması"
              value={mergedPage.buyersColumn.ctaDesc}
              multi
              onValueChange={val => updateSectionField('buyersColumn', 'ctaDesc', val)}
            />
            <LocField
              label="CTA Buton Mətni"
              value={mergedPage.buyersColumn.ctaBtn}
              onValueChange={val => updateSectionField('buyersColumn', 'ctaBtn', val)}
            />
          </div>
        )}

        {/* ── TAB 3: SELLERS / PRODUCERS COLUMN & STEPS ── */}
        {activeTab === 'sellers' && (
          <div className="space-y-4">
            <div className="bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider rounded">
              Satıcılar / İstehsalçılar Sütunu Başlıq & Görsəl
            </div>
            <ImageCard
              label="Satıcılar Sütunu Görseli"
              imgKey="HOW_IT_WORKS_SELLERS_IMAGE"
              imageUrl={images['HOW_IT_WORKS_SELLERS_IMAGE'] || mergedPage.sellersColumn.image || ''}
              uploading={uploading}
              onUrlChange={url => {
                onUpdateImgUrl('HOW_IT_WORKS_SELLERS_IMAGE', url);
                updateSectionField('sellersColumn', 'image', url);
              }}
              onTriggerUpload={onTriggerUpload}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <LocField
                label="Sütun Etiketi"
                hint="Məs: SATICILAR ÜÇÜN"
                value={mergedPage.sellersColumn.label}
                onValueChange={val => updateSectionField('sellersColumn', 'label', val)}
              />
              <LocField
                label="Sütun Açıqlaması"
                value={mergedPage.sellersColumn.desc}
                multi
                onValueChange={val => updateSectionField('sellersColumn', 'desc', val)}
              />
            </div>

            {renderStepsManager('seller', producerSteps, onChangeProducerSteps, PRODUCER_STEPS)}

            <div className="bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider rounded mt-2">
              Satıcılar Alt CTA Kartı
            </div>
            <LocField
              label="CTA Başlığı"
              value={mergedPage.sellersColumn.ctaTitle}
              onValueChange={val => updateSectionField('sellersColumn', 'ctaTitle', val)}
            />
            <LocField
              label="CTA Açıqlaması"
              value={mergedPage.sellersColumn.ctaDesc}
              multi
              onValueChange={val => updateSectionField('sellersColumn', 'ctaDesc', val)}
            />
            <LocField
              label="CTA Buton Mətni"
              value={mergedPage.sellersColumn.ctaBtn}
              onValueChange={val => updateSectionField('sellersColumn', 'ctaBtn', val)}
            />
          </div>
        )}

        {/* Sticky Bottom Save Bar */}
        <div className="sticky bottom-2 z-20 flex items-center justify-between bg-white/95 backdrop-blur border border-slate-200 rounded-lg px-4 py-2.5 shadow-md">
          <span className="text-xs text-slate-500">
            Alıcılar: <strong>{buyerSteps.length}</strong> addım · Satıcılar: <strong>{producerSteps.length}</strong> addım
          </span>
          <button
            type="button"
            onClick={() => onSaveAll({ how_it_works_page: mergedPage, buyer_steps: buyerSteps, producer_steps: producerSteps })}
            disabled={saving}
            className="flex items-center gap-1.5 h-8 px-4 bg-[#0f3156] hover:bg-[#081c33] text-white text-xs font-bold rounded cursor-pointer disabled:opacity-60"
          >
            {saving ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : saved ? (
              <CheckCircle className="w-3.5 h-3.5 text-emerald-300" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            {saving ? 'Yadda saxlanır...' : saved ? 'Yadda Saxlanıldı' : 'Yadda Saxla'}
          </button>
        </div>
      </div>
    </LangContext.Provider>
  );
};
