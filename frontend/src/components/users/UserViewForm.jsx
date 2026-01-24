import React from 'react';
import { X, Mail, Shield, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export default function UserViewForm({ user, onClose }) {
    console.log('UserViewForm user:', user);
  const roleStyles = {
    admin: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    user: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-black/80 backdrop-blur-3xl border border-emerald-400/40 rounded-3xl shadow-2xl overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-teal-500/15 to-cyan-500/20 pointer-events-none" />
        
        {/* Header */}
        <div className="relative flex items-center justify-between p-3 border-b border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
          <h2 className="text-2xl font-bold text-white">User Details</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-emerald-400 hover:text-white hover:bg-emerald-500/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="relative p-8 space-y-6">
          {/* Profile */}
<div className="flex items-center gap-3">
  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-400 flex items-center justify-center text-white text-xl font-bold shadow-md shadow-blue-200/30">
    {user.username?.[0] || user.email?.[0] || 'U'}
  </div>
  <div>
    <h3 className="text-xl font-bold text-white">{user.username || 'No name'}</h3>
    <span
      className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium border ${roleStyles[user.role] || roleStyles.user}`}
    >
      {"Admin"}
    </span>
  </div>
</div>


          {/* Details */}
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <Mail className="w-5 h-5 text-emerald-400 mt-0.5" />
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <p className="text-white font-medium">{user.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <Shield className="w-5 h-5 text-emerald-400 mt-0.5" />
              <div>
                <p className="text-sm text-slate-400">Role</p>
                <p className="text-white font-medium capitalize">{"Admin"}</p>
              </div>
            </div>
            {(user.created_at || user.createdAt) && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                <Calendar className="w-5 h-5 text-emerald-400 mt-0.5" />
                <div>
                <p className="text-sm text-slate-400">Joined</p>
                <p className="text-white font-medium">
                    {format(new Date(user.createdAt || user.created_at), 'MMMM d, yyyy')}
                </p>
                </div>
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}