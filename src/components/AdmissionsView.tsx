import { useState } from 'react';
import { Check, MessageSquare } from 'lucide-react';
import { ADMISSION_DETAILS, COLLEGE_INFO } from '../data/collegeData';

interface AdmissionsViewProps {
  onAskQuestion: (prompt: string) => void;
}

export function AdmissionsView({ onAskQuestion }: AdmissionsViewProps) {
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) => ({ ...prev, [doc]: !prev[doc] }));
  };

  const completedCount = ADMISSION_DETAILS.documentsRequired.filter(
    (doc) => checkedDocs[doc]
  ).length;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
            Admissions Guide · {COLLEGE_INFO.sampleNotice}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Admission Procedure & Eligibility
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-1.5 max-w-2xl">
            Step-by-step guidance for students and parents applying to first-year B.E./B.Tech or lateral entry engineering programs.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onAskQuestion('Explain the admission eligibility, steps, and required documents.')
          }
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          Ask About Admissions
        </button>
      </div>

      {/* Important Sample Dates Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {ADMISSION_DETAILS.importantDates.map((item) => (
          <div
            key={item.label}
            className="bg-white border border-slate-200 rounded-xl p-5"
          >
            <p className="text-xs text-slate-500 mb-1">{item.label}</p>
            <p className="font-display text-base font-semibold text-slate-900">
              {item.date}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Step-by-Step Procedure */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-6">
            Five-Step Admission Process
          </h2>

          <ol className="divide-y divide-slate-100">
            {ADMISSION_DETAILS.steps.map((s) => (
              <li key={s.step} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                <span className="font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums shrink-0 pt-0.5">
                  {s.step}.
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1">
                    {s.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Eligibility & Interactive Document Checklist */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Eligibility Criteria
            </h2>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed list-disc pl-5">
              {ADMISSION_DETAILS.eligibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Document Checklist
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {completedCount}/{ADMISSION_DETAILS.documentsRequired.length} ready
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Tick off items as you prepare for verification.
            </p>

            <div className="space-y-2.5">
              {ADMISSION_DETAILS.documentsRequired.map((doc) => {
                const isChecked = !!checkedDocs[doc];
                return (
                  <button
                    key={doc}
                    type="button"
                    onClick={() => toggleDoc(doc)}
                    className={`w-full flex items-start gap-3 text-left p-2.5 rounded-lg transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-blue-50 text-slate-900'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3" strokeWidth={3} />}
                    </span>
                    <span className={`text-sm leading-snug ${isChecked ? 'line-through text-slate-500' : ''}`}>
                      {doc}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
