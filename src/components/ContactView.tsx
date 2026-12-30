import { useState } from 'react';
import { Copy, Check, Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import { COLLEGE_INFO, CONTACT_DEPARTMENTS } from '../data/collegeData';

interface ContactViewProps {
  onAskQuestion: (prompt: string) => void;
}

export function ContactView({ onAskQuestion }: ContactViewProps) {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Admissions');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleCopy = (value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedValue(value);
    window.setTimeout(() => setCopiedValue(null), 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setFormError(data.error || 'Could not submit your enquiry. Please try again.');
        return;
      }

      setSubmittedRef(data.referenceId);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setFormError('Network error while submitting your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
            Contact Support · {COLLEGE_INFO.sampleNotice}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Campus Contact Directory
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-1.5 max-w-2xl">
            Reach the right department directly or leave a sample enquiry message below. All contact details are placeholder data for this mini-project.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onAskQuestion('Who should I contact for hostel, fee, and admission enquiries?')
          }
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          Ask Support in Chat
        </button>
      </div>

      {/* Main Campus Address Summary */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-slate-500 mb-0.5">Campus Location</p>
            <p className="text-sm text-slate-800 leading-relaxed">{COLLEGE_INFO.address}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-slate-500 mb-0.5">Main Reception & Admissions</p>
            <p className="font-mono text-sm text-slate-800 tabular-nums">{COLLEGE_INFO.phone}</p>
            <p className="font-mono text-sm text-slate-600 tabular-nums">{COLLEGE_INFO.admissionsPhone}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-slate-500 mb-0.5">Office Hours</p>
            <p className="text-sm text-slate-800 leading-relaxed">{COLLEGE_INFO.officeHours}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Department Directory */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100">
          {CONTACT_DEPARTMENTS.map((dept) => (
            <div key={dept.department} className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  {dept.department}
                </h2>
                <span className="text-xs text-slate-500">{dept.room}</span>
              </div>
              <p className="text-xs text-slate-500 mb-3">
                {dept.person} · {dept.hours}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <button
                  type="button"
                  onClick={() => handleCopy(dept.phone)}
                  className="inline-flex items-center gap-1.5 font-mono text-[13px] tabular-nums text-slate-700 hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  title="Copy phone number"
                >
                  <Phone className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  {dept.phone}
                  {copiedValue === dept.phone ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3 h-3 text-slate-400" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(dept.email)}
                  className="inline-flex items-center gap-1.5 text-[13px] text-slate-700 hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  title="Copy email address"
                >
                  <Mail className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  {dept.email}
                  {copiedValue === dept.email ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3 h-3 text-slate-400" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* Sample Enquiry Form */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-1">
            Send a Sample Enquiry
          </h2>
          <p className="text-xs text-slate-500 mb-5">
            Demo enquiry form for visitors who prefer a callback.
          </p>

          {submittedRef ? (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
              <h3 className="font-display text-base font-semibold text-[#1E3A8A]">
                Enquiry Received (Demo)
              </h3>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                Reference ID:{' '}
                <span className="font-mono font-semibold text-slate-900">
                  {submittedRef}
                </span>
              </p>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                This is a sample demonstration form. No external emails were dispatched.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="mt-4 px-4 py-2 text-xs font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Enquiry Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100"
                >
                  <option value="Admissions">Admissions & Eligibility</option>
                  <option value="Courses">Courses (CSE / ECE / EEE / Civil / Mech)</option>
                  <option value="Fees">Fees & Scholarships</option>
                  <option value="Hostel & Transport">Hostel & Transportation</option>
                  <option value="Academics">Exams & Academic Schedule</option>
                  <option value="General">General Information</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your question for the college office..."
                  className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-red-600">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] disabled:bg-slate-300 transition-colors cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Submit Enquiry'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
