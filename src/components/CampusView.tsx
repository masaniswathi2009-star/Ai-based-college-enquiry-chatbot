import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { FACILITIES, ACADEMIC_INFO, COLLEGE_INFO } from '../data/collegeData';
import { ImageWithFallback } from './ImageWithFallback';

interface CampusViewProps {
  onAskQuestion: (prompt: string) => void;
}

const EVENT_FILTERS = ['All', 'Schedule', 'Exams', 'Events'] as const;

export function CampusView({ onAskQuestion }: CampusViewProps) {
  const [eventFilter, setEventFilter] = useState<(typeof EVENT_FILTERS)[number]>('All');

  const filteredSchedule =
    eventFilter === 'All'
      ? ACADEMIC_INFO.schedule
      : ACADEMIC_INFO.schedule.filter((item) => item.category === eventFilter);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
            Facilities & Academics · {COLLEGE_INFO.sampleNotice}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Campus Facilities & Academic Calendar
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-1.5 max-w-2xl">
            Discover our engineering laboratories, central library, residential hostels, campus bus fleet, examination pattern, and annual student events.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onAskQuestion(
              'Give me an overview of the campus facilities, library hours, and annual events.'
            )
          }
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          Ask About Campus Life
        </button>
      </div>

      {/* Featured Photography Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 items-stretch">
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <ImageWithFallback
              src="/src/assets/images/library_lab_1798601885832.jpg"
              alt="Students studying inside the modern computer science lab and digital library"
              fallbackTitle="Labs & Central Library"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 flex-1">
            <p className="text-xs text-slate-500 mb-1">Academic Spaces · Sample</p>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Modern Laboratories & Digital Library
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mt-2">
              Equipped with 600+ networked workstations, dedicated project hubs, IEEE journals, and quiet study rooms extended until 10:00 PM during exams.
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <ImageWithFallback
              src="/src/assets/images/campus_hostel_1798601887048.jpg"
              alt="Clean student hostel building and campus shuttle bus walkway"
              fallbackTitle="Hostels & Transportation"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 flex-1">
            <p className="text-xs text-slate-500 mb-1">Student Living & Commute · Sample</p>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              On-Campus Hostels & Bus Connectivity
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mt-2">
              Safe separate residences for boys and girls alongside 18 GPS-tracked shuttle buses covering a 35 km radius across the city.
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Facility Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {FACILITIES.map((facility) => (
          <div
            key={facility.id}
            className="bg-white border border-slate-200 rounded-2xl p-6"
          >
            <p className="text-xs text-slate-500 mb-1">{facility.category}</p>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              {facility.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mt-2 mb-4">
              {facility.summary}
            </p>
            <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
              {facility.highlights.map((item) => (
                <li key={item} className="leading-snug">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Academic Pattern & Events Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-3">
            Examinations & Grading
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            {ACADEMIC_INFO.semesterSystem}
          </p>
          <ul className="space-y-3 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
            {ACADEMIC_INFO.examPattern.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Annual Academic Schedule & Events
            </h2>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
              {EVENT_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setEventFilter(filter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    eventFilter === filter
                      ? 'bg-white text-[#1D4ED8] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredSchedule.map((item) => (
              <div
                key={`${item.month}-${item.title}`}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-5"
              >
                <span className="font-mono text-xs font-semibold text-[#1D4ED8] w-24 shrink-0 pt-0.5">
                  {item.month}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <span className="text-xs text-slate-400">·</span>
                    <span className="text-xs text-slate-500">{item.category}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-snug mt-1">
                    {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
