import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import {
  COURSES,
  FEE_ADDONS,
  COLLEGE_INFO,
  formatINR,
} from '../data/collegeData';

interface FeesViewProps {
  onAskQuestion: (prompt: string) => void;
}

export function FeesView({ onAskQuestion }: FeesViewProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>('cse');
  const [selectedHostelIdx, setSelectedHostelIdx] = useState<number>(-1);
  const [selectedTransportIdx, setSelectedTransportIdx] = useState<number>(-1);

  const selectedCourse =
    COURSES.find((c) => c.id === selectedCourseId) ?? COURSES[0];

  const academicAnnual =
    selectedCourse.tuitionFee +
    selectedCourse.labLibraryFee +
    selectedCourse.examFee;
  const hostelAnnual =
    selectedHostelIdx >= 0 ? FEE_ADDONS.hostel[selectedHostelIdx].annualFee : 0;
  const transportAnnual =
    selectedTransportIdx >= 0
      ? FEE_ADDONS.transport[selectedTransportIdx].annualFee
      : 0;
  const oneTimeTotal = FEE_ADDONS.oneTimeFees.reduce((sum, f) => sum + f.amount, 0);
  const firstYearEstimate =
    academicAnnual + hostelAnnual + transportAnnual + oneTimeTotal;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
            Fee Overview · {COLLEGE_INFO.sampleNotice}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Course-Wise Fee Structure
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-1.5 max-w-2xl">
            All amounts shown below are clearly labeled sample annual fees for demonstration purposes. Use the estimator to plan optional hostel and bus charges.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onAskQuestion(
              'What scholarships and fee payment options are available for new students?'
            )
          }
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          Ask About Scholarships
        </button>
      </div>

      {/* Main Course Fee Table */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Annual Academic Fees by Branch (INR · Sample Data)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-6">Engineering Branch</th>
                <th className="py-3 px-4 text-right">Tuition Fee</th>
                <th className="py-3 px-4 text-right">Lab & Library</th>
                <th className="py-3 px-4 text-right">Exam Fee</th>
                <th className="py-3 px-6 text-right">Total Annual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {COURSES.map((course) => {
                const total =
                  course.tuitionFee + course.labLibraryFee + course.examFee;
                return (
                  <tr
                    key={course.id}
                    className="hover:bg-blue-50/40 transition-colors"
                  >
                    <td className="py-3.5 px-6 font-medium text-slate-900">
                      {course.name}{' '}
                      <span className="text-slate-500 font-normal">({course.shortName})</span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                      {formatINR(course.tuitionFee)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                      {formatINR(course.labLibraryFee)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                      {formatINR(course.examFee)}
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono tabular-nums font-semibold text-[#1D4ED8]">
                      {formatINR(total)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Fee Estimator + Scholarships */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-1">
            First-Year Cost Estimator
          </h2>
          <p className="text-xs text-slate-500 mb-6">
            Select a branch and optional campus services to view an estimated total (sample figures).
          </p>

          <div className="space-y-4 mb-6">
            <div>
              <label
                htmlFor="fee-branch"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Engineering Branch
              </label>
              <select
                id="fee-branch"
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.shortName})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="fee-hostel"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Hostel Accommodation (Optional)
                </label>
                <select
                  id="fee-hostel"
                  value={selectedHostelIdx}
                  onChange={(e) => setSelectedHostelIdx(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100"
                >
                  <option value={-1}>Day Scholar (No Hostel)</option>
                  {FEE_ADDONS.hostel.map((h, i) => (
                    <option key={h.type} value={i}>
                      {h.type} (+{formatINR(h.annualFee)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="fee-transport"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  College Bus Service (Optional)
                </label>
                <select
                  id="fee-transport"
                  value={selectedTransportIdx}
                  onChange={(e) => setSelectedTransportIdx(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100"
                >
                  <option value={-1}>No Bus Required</option>
                  {FEE_ADDONS.transport.map((t, i) => (
                    <option key={t.zone} value={i}>
                      {t.zone} (+{formatINR(t.annualFee)})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-2.5 text-sm">
            <div className="flex justify-between text-slate-700">
              <span>Annual Academic Fee ({selectedCourse.shortName})</span>
              <span className="font-mono tabular-nums">{formatINR(academicAnnual)}</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>One-time Admission & Refundable Deposit</span>
              <span className="font-mono tabular-nums">{formatINR(oneTimeTotal)}</span>
            </div>
            {hostelAnnual > 0 && (
              <div className="flex justify-between text-slate-700">
                <span>Hostel & Mess Dining</span>
                <span className="font-mono tabular-nums">{formatINR(hostelAnnual)}</span>
              </div>
            )}
            {transportAnnual > 0 && (
              <div className="flex justify-between text-slate-700">
                <span>Campus Bus Transport</span>
                <span className="font-mono tabular-nums">{formatINR(transportAnnual)}</span>
              </div>
            )}
            <div className="pt-3 mt-1 border-t border-slate-200 flex justify-between items-baseline">
              <span className="font-display font-semibold text-slate-900">
                Estimated First-Year Total
              </span>
              <span className="font-mono text-xl font-semibold text-[#1D4ED8] tabular-nums">
                {formatINR(firstYearEstimate)}
              </span>
            </div>
          </div>
        </section>

        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              One-Time Admission Charges
            </h2>
            <div className="divide-y divide-slate-100 text-sm">
              {FEE_ADDONS.oneTimeFees.map((item) => (
                <div key={item.label} className="py-3 first:pt-0 last:pb-0 flex justify-between gap-4">
                  <span className="text-slate-600">{item.label}</span>
                  <span className="font-mono tabular-nums font-medium text-slate-900 shrink-0">
                    {formatINR(item.amount)}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Scholarships (Sample)
            </h2>
            <div className="space-y-4">
              {FEE_ADDONS.scholarships.map((s) => (
                <div key={s.name}>
                  <h3 className="text-sm font-semibold text-slate-900">{s.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-0.5">{s.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
