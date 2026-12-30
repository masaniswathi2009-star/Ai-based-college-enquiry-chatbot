import { useState } from 'react';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { COURSES, formatINR, COLLEGE_INFO } from '../data/collegeData';

interface CoursesViewProps {
  onAskQuestion: (prompt: string) => void;
}

export function CoursesView({ onAskQuestion }: CoursesViewProps) {
  const [selectedId, setSelectedId] = useState<string>('cse');
  const selectedCourse = COURSES.find((c) => c.id === selectedId) ?? COURSES[0];
  const totalFee =
    selectedCourse.tuitionFee +
    selectedCourse.labLibraryFee +
    selectedCourse.examFee;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
            Undergraduate Programs · {COLLEGE_INFO.sampleNotice}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Engineering Courses Offered
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-1.5 max-w-2xl">
            Explore our five full-time B.E. / B.Tech engineering departments, including core subjects, laboratories, seat intake, and career opportunities.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onAskQuestion(
              'Compare all five engineering branches (CSE, ECE, EEE, Civil, Mechanical) briefly to help me choose.'
            )
          }
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          Compare in Chatbot
        </button>
      </div>

      {/* Segmented Branch Selector Tabs */}
      <div
        role="tablist"
        aria-label="Engineering branches"
        className="flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl overflow-x-auto mb-8"
      >
        {COURSES.map((course) => {
          const isActive = course.id === selectedId;
          return (
            <button
              key={course.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(course.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-white text-[#1D4ED8] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {course.shortName}
            </button>
          );
        })}
      </div>

      {/* Selected Course Detail */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-slate-500 mb-1.5">
              {selectedCourse.code} · {selectedCourse.duration}
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {selectedCourse.name}
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed mt-3">
              {selectedCourse.summary}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 sm:gap-8 lg:gap-3 shrink-0 lg:text-right">
            <div>
              <p className="text-xs text-slate-500">Annual Seat Intake (Sample)</p>
              <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
                {selectedCourse.intake} Seats
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Annual Fee (Sample)</p>
              <p className="font-mono text-xl font-semibold text-[#1D4ED8] tabular-nums">
                {formatINR(totalFee)}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
              Core Subjects
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {selectedCourse.coreSubjects.map((subject) => (
                <li key={subject} className="leading-snug">
                  {subject}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
              Dedicated Laboratories
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {selectedCourse.keyLabs.map((lab) => (
                <li key={lab} className="leading-snug">
                  {lab}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
              Common Career Roles
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {selectedCourse.careerPaths.map((role) => (
                <li key={role} className="leading-snug">
                  {role}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            Have questions about curriculum, mini-projects, or placements for {selectedCourse.shortName}?
          </p>
          <button
            type="button"
            onClick={() =>
              onAskQuestion(
                `Tell me more about the ${selectedCourse.name} (${selectedCourse.shortName}) branch, labs, fees, and career opportunities.`
              )
            }
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E3A8A] transition-colors cursor-pointer"
          >
            Ask about {selectedCourse.shortName} in chat
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Overview Table of All 5 Branches */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="font-display text-base font-semibold text-slate-900">
            All Programs at a Glance
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-6">Branch</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4 text-right">Intake</th>
                <th className="py-3 px-4 text-right">Annual Fee (Sample)</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {COURSES.map((course) => {
                const total = course.tuitionFee + course.labLibraryFee + course.examFee;
                return (
                  <tr
                    key={course.id}
                    className={`transition-colors hover:bg-blue-50/40 ${
                      course.id === selectedId ? 'bg-blue-50/50' : ''
                    }`}
                  >
                    <td className="py-3.5 px-6 font-medium text-slate-900">
                      {course.name}{' '}
                      <span className="text-slate-500 font-normal">({course.shortName})</span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {course.duration}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                      {course.intake}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900 font-medium">
                      {formatINR(total)}
                    </td>
                    <td className="py-3.5 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedId(course.id)}
                        className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E3A8A] cursor-pointer"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
