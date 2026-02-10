import React from 'react';
import { format } from 'date-fns';
import { X, Users, MapPin, Calendar, BookOpen, Target, ChevronRight } from 'lucide-react';

const changeName = (text) => {
  return text
    .toLowerCase()
    .split(' ')
    .filter((word) => word)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export default function CourseViewForm({ course, onClose }) {
  // Function to convert description text into bullet points
  const formatDescriptionToList = (description) => {
    if (!description) return [];

    // Split by common separators: new lines, commas, periods, or bullet characters
    const lines = description.split(/[\n,၊။•-]/);

    // Filter out empty lines and trim whitespace
    return lines
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .map((line) => line.replace(/^\d+\.\s*/, '')); // Remove number prefixes like "1. "
  };

  const descriptionItems = formatDescriptionToList(course.description);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-emerald-400/30 bg-black/80 shadow-2xl backdrop-blur-3xl">
        {/* Consistent gradient with UserViewForm */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-cyan-500/15" />

        {/* Header - Matching UserViewForm style */}
        <div className="relative border-b border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="bg-gradient-to-r from-emerald-200 to-cyan-200 bg-clip-text text-xl font-bold text-transparent">
                သင်တန်းအသေးစိတ်
              </h2>
              <p className="mt-1 text-xs text-slate-300">သင်တန်းဆိုင်ရာအချက်အလက်များ</p>
            </div>
            <button
              onClick={onClose}
              className="rounded-xl p-2 text-slate-300 backdrop-blur-xl transition-all hover:bg-white/5 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="relative p-6">
          <div className="space-y-4">
            {/* Statistics Grid - Updated colors */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition-all duration-300 hover:bg-transparent">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg border border-white/10 bg-black/40 p-2">
                    <Users className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-300">ကျောင်းသားများ</p>
                    <p className="text-lg font-bold text-white">{course?.studentCount || 0}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition-all duration-300 hover:bg-transparent">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg border border-white/10 bg-black/40 p-2">
                    <Target className="h-5 w-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-300">ပြီးမြောက်မှု</p>
                    <p className="text-lg font-bold text-white">75%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Section - Matching UserViewForm */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:bg-transparent">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
                သင်တန်းအချက်အလက်
              </h4>

              <div className="space-y-4">
                <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-purple-400/30">
                      <BookOpen className="h-4 w-4 text-purple-400" />
                    </div>
                    <span className="text-sm text-slate-300">သင်တန်းအမည်</span>
                  </div>
                  <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium text-white">
                    {changeName(course.name || course.courseName || 'No name')}
                  </span>
                </div>

                <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-blue-400/30">
                      <MapPin className="h-4 w-4 text-blue-400" />
                    </div>
                    <span className="text-sm text-slate-300">မြို့နယ်</span>
                  </div>
                  <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium text-white">
                    {course.township?.name || 'Main Branch'}
                  </span>
                </div>

                <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-yellow-400/30">
                      <Users className="h-4 w-4 text-yellow-400" />
                    </div>
                    <span className="text-sm text-slate-300">သင်တန်းဆရာ</span>
                  </div>
                  <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium text-white">
                    {course.township?.teacher || '-'}
                  </span>
                </div>

                <div className="group flex items-center justify-between transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-green-400/30">
                      <Calendar className="h-4 w-4 text-green-400" />
                    </div>
                    <span className="text-sm text-slate-300">စတင်သည့်ရက်စွဲ</span>
                  </div>
                  <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium text-white">
                    {course.createdAt || course.created_at
                      ? format(new Date(course.createdAt || course.created_at), 'MMM d, yyyy')
                      : '-'}
                  </span>
                </div>
              </div>
            </div>

            {/* သင်ခန်းစာများ Section - Updated with dotted list */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:bg-transparent">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-teal-500/20">
                  <BookOpen className="h-3.5 w-3.5 text-teal-400" />
                </div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
                  သင်ခန်းစာများ
                </h4>
              </div>

              {descriptionItems.length > 0 ? (
                <ul className="space-y-2">
                  {descriptionItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-white/90">
                      <div className="mt-1 flex items-center">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-400"></div>
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : course.description ? (
                <div className="text-sm italic text-white/70">{course.description}</div>
              ) : (
                <div className="text-sm italic text-slate-500">
                  သင်ခန်းစာအချက်အလက်များ မရှိသေးပါ
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Decorative bottom accent - Matching UserViewForm */}
        <div className="h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      </div>
    </div>
  );
}
