import React from 'react';
import { X, Mail, Shield, Calendar, User, Phone } from 'lucide-react';
import { format } from 'date-fns';

const changeName = (text) => {
  return text
    .toLowerCase()
    .split(' ')
    .filter((word) => word)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export default function UserViewForm({ user, onClose }) {
  const iconColors = {
    mail: 'text-emerald-400',
    shield: 'text-purple-400',
    calendar: 'text-blue-400',
    phone: 'text-green-400',
    user: 'text-yellow-400',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Reduced width from max-w-xl to max-w-md */}
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-emerald-400/30 bg-black/80 shadow-2xl backdrop-blur-3xl">
        {/* Original Background Gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-cyan-500/15" />

        {/* Header - Updated style */}
        <div className="relative border-b border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="bg-gradient-to-r from-emerald-200 to-cyan-200 bg-clip-text text-xl font-bold text-transparent">
                အသုံးပြုသူ အသေးစိတ်
              </h2>
              <p className="mt-1 text-xs text-slate-300">အသုံးပြုသူဆိုင်ရာအချက်အလက်များ</p>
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
            {/* User Details Grid - Changed to single column */}
            <div className="space-y-4">
              {/* Email */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition-all duration-300 hover:bg-transparent">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg border border-white/10 bg-black/40 p-2">
                    <Mail className={`h-5 w-5 ${iconColors.mail}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-slate-300">အီးမေးလ်</p>
                    <p className="truncate pt-1 text-sm font-medium text-white">
                      {user.email || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone Number */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition-all duration-300 hover:bg-transparent">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg border border-white/10 bg-black/40 p-2">
                    <Phone className={`h-5 w-5 ${iconColors.phone}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-slate-300">ဖုန်းနံပါတ်</p>
                    <p className="pt-1 text-sm font-medium text-white">
                      {user.phone || '070707070'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Details Section */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:bg-transparent">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
                အသုံးပြုသူအချက်အလက်
              </h4>

              <div className="space-y-4">
                {/* UserName */}
                <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-purple-400/30">
                      <User className={`h-4 w-4 ${iconColors.user}`} />
                    </div>
                    <span className="text-sm text-slate-300">အသုံးပြုသူ အမည်</span>
                  </div>
                  <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium capitalize text-white">
                    {changeName(user.username || 'No name')}
                  </span>
                </div>

                {/* Role */}
                <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-purple-400/30">
                      <Shield className={`h-4 w-4 ${iconColors.shield}`} />
                    </div>
                    <span className="text-sm text-slate-300">လုပ်ပိုင်ခွင့်</span>
                  </div>
                  <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium capitalize text-white">
                    {user.role || 'admin'}
                  </span>
                </div>

                {/* Created Date */}
                {(user.created_at || user.createdAt) && (
                  <div className="group flex items-center justify-between border-b border-white/10 pb-3 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg border border-white/10 bg-black/30 p-1.5 transition-colors group-hover:border-blue-400/30">
                        <Calendar className={`h-4 w-4 ${iconColors.calendar}`} />
                      </div>
                      <span className="text-sm text-slate-300">စာရင်းသွင်းသည့်နေ့</span>
                    </div>
                    <span className="rounded-lg border border-white/30 px-3 py-1 text-left text-sm font-medium text-white">
                      {format(new Date(user.createdAt || user.created_at), 'MMMM d, yyyy')}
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
