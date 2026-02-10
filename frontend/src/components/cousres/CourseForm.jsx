import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useQuery } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCourseApi, updateCourseApi } from '@/api/courses/courses';
import { getAllTownshipsApi } from '@/api/townships/townships';
import { toastSuccess, toastError } from '@/components/notification/notification';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { X,  BookOpen, MapPin, BookText, CheckCircle} from 'lucide-react';

export default function CourseForm({ onClose, course = null }) {
  const isEditing = !!course;
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    name: course?.name || '',
    township_id: course?.township?._id || undefined,
    description: course?.description || '',
  });

  const { data: townships = [] } = useQuery({
    queryKey: ['townships'],
    queryFn: async () => {
      const res = await getAllTownshipsApi();
      return res.data;
    },
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'သင်တန်းအမည် ဖြည့်ရန်လိုအပ်သည်';
    }
    if (!formData.township_id) {
      newErrors.township_id = 'မြို့နယ် ဖြည့်ရန်လိုအပ်သည်';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'သင်တန်းအသေးစိတ် ဖြည့်ရန်လိုအပ်သည်';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
  };

  const mutation = useMutation({
    mutationFn: (data) => {
      if (isEditing) {
        return updateCourseApi(course?._id, data);
      }
      return createCourseApi(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      toastSuccess(
        isEditing ? 'သင်တန်း ပြင်ဆင်ရန်' : 'သင်တန်း စာရင်းသွင်းရန်',
        isEditing
          ? 'သင်တန်းကို အောင်မြင်စွာ ပြင်ဆင်ပြီးပါပြီ။'
          : 'သင်တန်းကို အောင်မြင်စွာ စာရင်းသွင်းပြီးပါပြီ။'
      );
      onClose();
    },
    onError: (error) => {
      toastError(
        'အမှား',
        error?.response?.data?.message || 'သင်တန်းကို စာရင်းသွင်းခြင်း မအောင်မြင်ပါ။'
      );
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      mutation.mutate(formData);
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
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {isEditing ? 'သင်တန်း ပြင်ဆင်ရန်' : 'သင်တန်း အသစ်ထည့်ရန်'}
              </h2>
              <p className="pt-1 text-sm text-emerald-300">
                {isEditing ? 'သင်တန်း အချက်အလက်များ ပြင်ဆင်ရန်' : 'သင်တန်း အသစ် စာရင်းသွင်းရန်'}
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

        {/* Form - Single Column Format */}
        <form onSubmit={handleSubmit} className="relative space-y-4 p-6">
          {/* Course Name */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-yellow-500/20">
                <BookOpen className="h-3.5 w-3.5 text-yellow-400" />
              </div>
              <Label className="text-sm font-medium text-white/90">သင်တန်းအမည်</Label>
            </div>
            <input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              onBlur={() => handleBlur('name')}
              placeholder="သင်တန်းအမည် ထည့်ရန်"
              className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-xl transition-all focus:border-emerald-500 focus:bg-white/10 focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* township_id Dropdown */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-purple-500/20">
                <MapPin className="h-3.5 w-3.5 text-purple-400" />
              </div>
              <Label className="text-sm font-medium text-white/90">မြို့နယ်</Label>
            </div>
            <Select
              value={formData.township_id}
              onValueChange={(value) => setFormData({ ...formData, township_id: value })}
            >
              <SelectTrigger className="h-[42px] border-white/20 bg-white/5 text-sm text-white backdrop-blur-xl focus:border-emerald-500 focus:ring-emerald-500">
                <SelectValue placeholder="မြို့နယ်ရွေးချယ်ပါ" />
              </SelectTrigger>
              <SelectContent className="bg-emerald/500 border-white/20 text-white backdrop-blur-xl">
                {townships.map((township) => (
                  <SelectItem key={township._id} value={township._id} className="text-sm">
                    {`${township.name}${township.branch ? ` (${township.branch})` : ''}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.township_id && (
              <p className="mt-1 text-xs text-red-500">{errors.township_id}</p>
            )}
          </div>

          {/* Course Description (Textarea) */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500/20">
                <BookText className="h-3.5 w-3.5 text-emerald-400" />
              </div>
              <Label className="text-sm font-medium text-white/90">သင်တန်း အသေးစိတ်</Label>
            </div>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              onBlur={() => handleBlur('description')}
              placeholder="ဤသင်တန်းတွင် သင်ကြားပို့ချမည့် အကြောင်းအရာများ၊ သင်ယူရမည့် စွမ်းရည်များနှင့် အခြားအချက်အလက်များကို ရေးသားပါ..."
              rows={4}
              className="w-full resize-none rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/40 backdrop-blur-xl transition-all focus:border-emerald-500 focus:bg-white/10 focus:outline-none"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-500">{errors.description}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex flex-1 items-center justify-center gap-2 border-white/20 bg-white/5 py-2.5 text-sm text-white/80 backdrop-blur-xl transition-all hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
              ပယ်ဖျက်ခြင်း
            </Button>
            <Button
              type="submit"
              // disabled={mutation.isPending}
              className="flex flex-1 items-center justify-center gap-2 border-0 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 py-2.5 text-sm text-white shadow-lg shadow-emerald-500/30 transition-all hover:from-emerald-600 hover:via-teal-600 hover:to-cyan-600"
            >
              {isEditing ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  သင်တန်းကို ပြင်ဆင်မည်
                </>
              ) : (
                <>
                  <BookOpen className="h-4 w-4" />
                  သင်တန်း စာရင်းသွင်းမည်
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
