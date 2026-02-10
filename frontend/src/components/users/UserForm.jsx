import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { updateUserApi, createUserApi } from '@/api/users/users';
import {
  X,
  Loader2,
  UserPlus,
  User,
  Mail,
  Lock,
  CheckCircle,
  AlertCircle,
  Shield,
  KeyRound,
} from 'lucide-react';
import { toastSuccess, toastError } from '@/components/notification/notification';

export default function UserForm({ onClose, user = null }) {
  const queryClient = useQueryClient();
  const isEditing = !!user;

  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    password: user?.password || '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'အသုံးပြုသူအမည် ဖြည့်ရန်လိုအပ်သည်';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'အီးမေးလ် ဖြည့်ရန်လိုအပ်သည်';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'အီးမေးလ် ပုံစံ မှားနေပါသည်';
    }

    if (!isEditing && !formData.password.trim()) {
      newErrors.password = 'စာကားဝှက် ဖြည့်ရန်လိုအပ်သည်';
    } else if (formData.password && formData.password.length < 6) {
      newErrors.password = 'စာကားဝှက် အနည်းဆုံး ၆ လုံး ရှိရမည်';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    const newErrors = { ...errors };
    if (field === 'username' && !formData.username.trim()) {
      newErrors.username = 'အသုံးပြုသူအမည် ဖြည့်ရန်လိုအပ်သည်';
    } else if (field === 'email' && !formData.email.trim()) {
      newErrors.email = 'အီးမေးလ် ဖြည့်ရန်လိုအပ်သည်';
    } else if (
      field === 'email' &&
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = 'အီးမေးလ် ပုံစံ မှားနေပါသည်';
    } else if (field === 'password' && !isEditing && !formData.password.trim()) {
      newErrors.password = 'စာကားဝှက် ဖြည့်ရန်လိုအပ်သည်';
    } else if (field === 'password' && formData.password && formData.password.length < 6) {
      newErrors.password = 'စာကားဝှက် အနည်းဆုံး ၆ လုံး ရှိရမည်';
    } else {
      delete newErrors[field];
    }
    setErrors(newErrors);
  };

  const getFieldStatus = (field) => {
    if (!touched[field]) return 'default';
    if (errors[field]) return 'error';
    if (formData[field]) return 'success';
    return 'default';
  };

  const mutation = useMutation({
    mutationFn: (data) => {
      if (isEditing) {
        return updateUserApi(user._id, data);
      }
      return createUserApi(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toastSuccess(
        isEditing ? 'အသုံးပြုသူ ပြင်ဆင်ရန်' : 'အသုံးပြုသူ စာရင်းသွင်းရန်',
        isEditing
          ? 'အသုံးပြုသူကို အောင်မြင်စွာ ပြင်ဆင်ပြီးပါပြီ။'
          : 'အသုံးပြုသူကို အောင်မြင်စွာ စာရင်းသွင်းပြီးပါပြီ။'
      );
      onClose();
    },
    onError: (error) => {
      toastError(
        'အမှား',
        error.response?.data?.message || 'အသုံးပြုသူကို စာရင်းသွင်းခြင်း မအောင်မြင်ပါ။'
      );
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      mutation.mutate(formData);
    }
  };

  const getInputClassName = (field) => {
    const status = getFieldStatus(field);
    const baseClasses =
      'w-full rounded-lg border px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-xl transition-all focus:outline-none focus:ring-2 ';

    switch (status) {
      case 'success':
        return (
          baseClasses +
          'border-emerald-500 bg-emerald-500/10 focus:ring-emerald-500/30 focus:border-emerald-500'
        );
      case 'error':
        return (
          baseClasses + 'border-red-500 bg-red-500/10 focus:ring-red-500/30 focus:border-red-500'
        );
      default:
        return (
          baseClasses +
          'border-white/20 bg-white/5 focus:ring-emerald-500/30 focus:border-emerald-500'
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-emerald-400/30 bg-black/80 shadow-2xl backdrop-blur-3xl">
        {/* Background Gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-cyan-500/15" />

        {/* Header */}
        <div className="relative flex items-center justify-between border-b border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/5 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 shadow-lg shadow-emerald-500/30">
              <UserPlus className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {isEditing ? 'အသုံးပြုသူ ပြင်ဆင်ရန်' : 'အသုံးပြုသူ အသစ်ထည့်ရန်'}
              </h2>
              <p className="pt-1 text-sm text-emerald-300">
                {isEditing
                  ? 'အသုံးပြုသူ အချက်အလက်များ ပြင်ဆင်ရန်'
                  : 'အသုံးပြုသူ အသစ် စာရင်းသွင်းရန်'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-emerald-400 transition-all hover:bg-emerald-500/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="relative space-y-4 p-6">
          {/* Username Field */}
          <div className="space-y-2">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500/20">
                <User className="h-3.5 w-3.5 text-emerald-400" />
              </div>
              <Label className="text-sm font-medium text-white/90">အသုံးပြုသူအမည်</Label>
              {getFieldStatus('username') === 'success' && (
                <CheckCircle className="h-4 w-4 text-emerald-500" />
              )}
              {getFieldStatus('username') === 'error' && (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
            </div>
            <div className="relative">
              <input
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                onBlur={() => handleBlur('username')}
                placeholder="အသုံးပြုသူအမည် ထည့်ရန်"
                className={getInputClassName('username')}
              />
            </div>
            {errors.username && (
              <div className="flex items-center gap-2 pt-1 text-sm text-red-400">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{errors.username}</span>
              </div>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-teal-500/20">
                <Mail className="h-3.5 w-3.5 text-teal-400" />
              </div>
              <Label className="text-sm font-medium text-white/90">အီးမေးလ်</Label>
              {getFieldStatus('email') === 'success' && (
                <CheckCircle className="h-4 w-4 text-emerald-500" />
              )}
              {getFieldStatus('email') === 'error' && (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
            </div>
            <div className="relative">
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                onBlur={() => handleBlur('email')}
                placeholder="အီးမေးလ် ထည့်ရန်"
                disabled={isEditing}
                className={
                  getInputClassName('email') + ' disabled:cursor-not-allowed disabled:opacity-50'
                }
              />
            </div>
            {errors.email && (
              <div className="flex items-center gap-2 pt-1 text-sm text-red-400">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{errors.email}</span>
              </div>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-cyan-500/20">
                <KeyRound className="h-3.5 w-3.5 text-cyan-400" />
              </div>
              <Label className="text-sm font-medium text-white/90">
                စာကားဝှက် {!isEditing && <span className="text-red-400">*</span>}
              </Label>
              {getFieldStatus('password') === 'success' && (
                <CheckCircle className="h-4 w-4 text-emerald-500" />
              )}
              {getFieldStatus('password') === 'error' && (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
            </div>
            <div className="relative">
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                onBlur={() => handleBlur('password')}
                className={getInputClassName('password')}
                placeholder={
                  isEditing ? 'စာကားဝှက်အသစ် (မထည့်လျှင် မပြောင်းပါ)' : 'စာကားဝှက်ထည့်ပါ'
                }
              />
            </div>
            {errors.password && (
              <div className="flex items-center gap-2 pt-1 text-sm text-red-400">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{errors.password}</span>
              </div>
            )}
            {!isEditing && (
              <div className="flex items-center gap-2 pt-1 text-xs text-emerald-400/80">
                <Shield className="h-3 w-3" />
                <span>စာကားဝှက် အနည်းဆုံး ၆ လုံး ရှိရမည်</span>
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 border-t border-emerald-500/20 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex flex-1 items-center justify-center gap-2 border-white/20 bg-white/5 py-2.5 text-sm text-white/80 backdrop-blur-xl transition-all hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
              ပယ်ဖျက်မည်
            </Button>
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="flex flex-1 items-center justify-center gap-2 border-0 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 py-2.5 text-sm text-white shadow-lg shadow-emerald-500/30 transition-all hover:from-emerald-600 hover:via-teal-600 hover:to-cyan-600"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  ဆောင်ရွက်နေသည်...
                </>
              ) : isEditing ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  ပြင်ဆင်မည်
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" />
                  စာရင်းသွင်းမည်
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
