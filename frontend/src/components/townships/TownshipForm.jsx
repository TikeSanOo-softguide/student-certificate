import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { updateTownshipApi, createTownshipApi } from '@/api/townships/townships';
import {
  X,
  Loader2,
  MapPin,
  MapPinPlus,
  Airplay,
  CheckCircle,
  AlertCircle,
  UserCircle,
} from 'lucide-react';
import { toastSuccess, toastError } from '@/components/notification/notification';

export default function TownshipForm({ onClose, township = null }) {
  const queryClient = useQueryClient();
  const isEditing = !!township;

  const [formData, setFormData] = useState({
    name: township?.name || '',
    branch: township?.branch || '',
    teacher: township?.teacher || '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'မြို့နယ်အမည် ဖြည့်ရန်လိုအပ်သည်';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    const newErrors = { ...errors };
    if (field === 'name' && !formData.name.trim()) {
      newErrors.name = 'မြို့နယ်အမည် ဖြည့်ရန်လိုအပ်သည်';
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
        return updateTownshipApi(township._id, data);
      }
      return createTownshipApi(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['townships'] });
      toastSuccess(
        isEditing ? 'မြို့နယ် ပြင်ဆင်ရန်' : 'မြို့နယ် စာရင်းသွင်းရန်',
        isEditing
          ? 'မြို့နယ်ကို အောင်မြင်စွာ ပြင်ဆင်ပြီးပါပြီ။'
          : 'မြို့နယ်ကို အောင်မြင်စွာ စာရင်းသွင်းပြီးပါပြီ။'
      );
      onClose();
    },
    onError: (error) => {
      toastError(
        'အမှား',
        error?.response?.data?.message || 'မြို့နယ်ကို စာရင်းသွင်းခြင်း မအောင်မြင်ပါ။'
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
              <MapPinPlus className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {isEditing ? 'မြို့နယ် ပြင်ဆင်ရန်' : 'မြို့နယ် အသစ်ထည့်ရန်'}
              </h2>
              <p className="pt-1 text-sm text-emerald-300">
                {isEditing ? 'မြို့နယ် အချက်အလက်များ ပြင်ဆင်ရန်' : 'မြို့နယ် အသစ် စာရင်းသွင်းရန်'}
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
          {/* Township Name Field */}
          <div className="space-y-2">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500/20">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              </div>
              <Label className="text-sm font-medium text-white/90">မြို့နယ်အမည်</Label>
              {getFieldStatus('name') === 'success' && (
                <CheckCircle className="h-4 w-4 text-emerald-500" />
              )}
              {getFieldStatus('name') === 'error' && (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
            </div>
            <div className="relative">
              <input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                onBlur={() => handleBlur('name')}
                placeholder="မြို့နယ် အမည် ထည့်ရန်"
                className={getInputClassName('name')}
              />
            </div>
            {errors.name && (
              <div className="flex items-center gap-2 pt-1 text-sm text-red-400">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{errors.name}</span>
              </div>
            )}
          </div>

          {/* Branch Field - No Validation */}
          <div className="space-y-2">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-teal-500/20">
                <Airplay className="h-3.5 w-3.5 text-teal-400" />
              </div>
              <Label className="text-sm font-medium text-white/90">ဘရန်ချ်</Label>
            </div>
            <div className="relative">
              <input
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                placeholder="ဘရန်ချ် အမည် ထည့်ရန်"
                className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-xl transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
          </div>

          {/* Teacher Field - No Validation */}
          <div className="space-y-2">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-teal-500/20">
                <UserCircle className="h-3.5 w-3.5 text-teal-400" />
              </div>
              <Label className="text-sm font-medium text-white/90">သင်တန်းဆရာ</Label>
            </div>
            <div className="relative">
              <input
                value={formData.teacher}
                onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                placeholder="သင်တန်းဆရာ အမည် ထည့်ရန်"
                className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-xl transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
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
                  <MapPinPlus className="h-4 w-4" />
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
