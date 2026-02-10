import React from 'react';
import {
  X,
  User,
  Hash,
  BookOpen,
  MapPin,
  Target,
  Mail,
  Calendar,
  Award,
} from 'lucide-react';
import { format } from 'date-fns';

const changeName = (text) => {
  return text
    .toLowerCase()
    .split(' ')
    .filter((word) => word)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export default function StudentViewForm({ student, onClose }) {
  const iconColors = {
    user: 'text-yellow-400',
    hash: 'text-blue-400',
    book: 'text-emerald-400',
    map: 'text-purple-400',
    target: 'text-cyan-400',
    mail: 'text-red-400',
    phone: 'text-green-400',
    calendar: 'text-orange-400',
    award: 'text-pink-400',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-emerald-400/30 bg-black/80 shadow-2xl backdrop-blur-3xl">
        {/* Background Gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-cyan-500/15" />

        {/* Header */}
        <div className="relative border-b border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="bg-gradient-to-r from-emerald-200 to-cyan-200 bg-clip-text text-xl font-bold text-transparent">
                ကျောင်းသား အသေးစိတ်
              </h2>
              <p className="mt-1 text-xs text-slate-300">ကျောင်းသားဆိုင်ရာအချက်အလက်များ</p>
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
            {/* Main Student Details Grid */}
            <div className="grid grid-cols-2 gap-3">
              {/* Student Number */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition-all duration-300 hover:bg-transparent">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg border border-white/10 bg-black/40 p-2">
                    <Hash className={`h-5 w-5 ${iconColors.hash}`} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-300">ကျောင်းသားနံပါတ်</p>
                    <p className="text-lg font-bold text-white">{student?.code || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Completion Rate */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition-all duration-300 hover:bg-transparent">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg border border-white/10 bg-black/40 p-2">
                    <Target className={`h-5 w-5 ${iconColors.target}`} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-300">ပြီးစီးမှု</p>
                    <p className="text-lg font-bold text-white">
                      {student?.status  === 'complete'? '100%' : '0%'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:bg-transparent">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
                ကျောင်းသားအချက်အလက်
              </h4>

              <div className="space-y-4">
                {/* Student Name */}
                <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-yellow-400/30">
                      <User className={`h-4 w-4 ${iconColors.user}`} />
                    </div>
                    <span className="text-sm text-slate-300">ကျောင်းသားအမည်</span>
                  </div>
                  <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium capitalize text-white">
                    {changeName(student?.name || 'No name')}
                  </span>
                </div>

                {/* Course */}
                <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-emerald-400/30">
                      <BookOpen className={`h-4 w-4 ${iconColors.book}`} />
                    </div>
                    <span className="text-sm text-slate-300">သင်တန်း</span>
                  </div>
                  <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium text-white">
                    {changeName(student?.course_id?.name) || 'No Course'}
                  </span>
                </div>

                {/* Township */}
                <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-purple-400/30">
                      <MapPin className={`h-4 w-4 ${iconColors.map}`} />
                    </div>
                    <span className="text-sm text-slate-300">မြို့နယ်အမည်</span>
                  </div>
                  <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium text-white">
                      {`${changeName(student.township_id?.name)}${
                      student.township_id?.branch ? ` (${student.township_id?.branch})` : "No Branch"
                    }`}
                  </span>
                </div>

                {/* Email */}
                {student.email && (
                  <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-red-400/30">
                        <Mail className={`h-4 w-4 ${iconColors.mail}`} />
                      </div>
                      <span className="text-sm text-slate-300">အီးမေးလ်</span>
                    </div>
                    <span className="max-w-[150px] truncate rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium text-white">
                      {student?.email}
                    </span>
                  </div>
                )}

                {/* Registration Date */}
                {(student.created_at || student.registrationDate) && (
                  <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-orange-400/30">
                        <Calendar className={`h-4 w-4 ${iconColors.calendar}`} />
                      </div>
                      <span className="text-sm text-slate-300">စာရင်းသွင်းသည့်နေ့</span>
                    </div>
                    <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium text-white">
                      {student?.createdAt || student?.created_at
                        ? format(new Date(student?.createdAt || student?.created_at), 'MMM d, yyyy')
                        : '-'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Decorative bottom accent */}
        <div className="h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      </div>
    </div>
  );
}
