import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { getAllTownshipsApi } from '@/api/townships/townships';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createStudentApi, updateStudentApi } from '@/api/students/students';
import { toastSuccess, toastError } from '@/components/notification/notification';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  X,
  UserPlus,
  User,
  Hash,
  MapPin,
  BookOpen,
  Target,
  Calendar,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

export default function StudentForm({ onClose, student = null }) {
  const isEditing = !!student;
  const queryClient = useQueryClient();

  const { data: townships = [] } = useQuery({
    queryKey: ['townships'],
    queryFn: async () => {
      const res = await getAllTownshipsApi();
      return res.data;
    },
  });

  const formatDateForInput = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0]; // yyyy-mm-dd
  };

  const [formData, setFormData] = useState({
    name: student?.name || '',
    code: student?.code || '',
    township_id: student?.township_id?._id || '',
    course_id: student?.course_id?._id || '',
    status: student?.status || 'incomplete',
    created_at: isEditing
      ? formatDateForInput(student?.created_at || student?.createdAt)
      : formatDateForInput(new Date()),
  });

  const [errors, setErrors] = useState({});
  const [selectedCourses, setSelectedCourses] = useState([]);

  // Validation function
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'ကျေးဇူးပြု၍ ကျောင်းသားအမည် ထည့်သွင်းပါ';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'ကျောင်းသားအမည်သည် အနည်းဆုံး ၃ လုံး ရှိရမည်';
    }

    if (!formData.code.trim()) {
      newErrors.code = 'ကျေးဇူးပြု၍ ကျောင်းသားနံပါတ် ထည့်သွင်းပါ';
    }

    if (!formData.township_id) {
      newErrors.township_id = 'ကျေးဇူးပြု၍ မြို့နယ် ရွေးချယ်ပါ';
    }

    if (!formData.course_id) {
      newErrors.course_id = 'ကျေးဇူးပြု၍ သင်တန်း ရွေးချယ်ပါ';
    }

    if (!formData.created_at) {
      newErrors.created_at = 'ကျေးဇူးပြု၍ စာရင်းသွင်းသည့်နေ့ ရွေးချယ်ပါ';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Editing mode မှာ township_id ရဲ့ courses ကို initialize လုပ်
  useEffect(() => {
    if (isEditing && student?.township_id) {
      const selectedUser = townships.find((u) => u._id === student.township_id._id);
      if (selectedUser?.courses) {
        setSelectedCourses(selectedUser.courses);
      }
    }
  }, [isEditing, student, townships]);

  const handleUserChange = (townshipId) => {
    const selectedUser = townships.find((u) => u._id === townshipId);
    setFormData({
      ...formData,
      township_id: townshipId,
      course_id: '', // Reset course
    });
    setSelectedCourses(selectedUser?.courses || []);
    // Clear error when township selects
    if (errors.township_id) {
      setErrors({ ...errors, township_id: '' });
    }
  };

  const mutation = useMutation({
    mutationFn: (data) => {
      if (isEditing) {
        return updateStudentApi(student._id, data); // Changed from updateCourseApi to updateStudentApi
      }
      return createStudentApi(data); // Changed from createCourseApi to createStudentApi
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] }); // Changed from 'courses' to 'students'
      toastSuccess(
        isEditing ? 'ကျောင်းသား ပြင်ဆင်ခြင်း' : 'ကျောင်းသား စာရင်းသွင်းခြင်း',
        isEditing
          ? 'ကျောင်းသားကို အောင်မြင်စွာ ပြင်ဆင်ပြီးပါပြီ။'
          : 'ကျောင်းသားကို အောင်မြင်စွာ စာရင်းသွင်းပြီးပါပြီ။'
      );
      onClose();
    },
    onError: (error) => {
      toastError('အမှား', error?.response?.data?.message || 'ကျောင်းသားကို စာရင်းသွင်းခြင်း မအောင်မြင်ပါ။');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      mutation.mutate(formData);
    }
  };

  // Input change handler with error clearing
  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    // Clear error when township starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-emerald-400/30 bg-black/80 shadow-2xl backdrop-blur-3xl">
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
                {isEditing ? 'ကျောင်းသား ပြင်ဆင်ရန်' : 'ကျောင်းသား အသစ်ထည့်ရန်'}
              </h2>
              <p className="pt-1 text-sm text-emerald-300">
                {isEditing
                  ? 'ကျောင်းသား အချက်အလက်များ ပြင်ဆင်ရန်'
                  : 'ကျောင်းသား အသစ် စာရင်းသွင်းရန်'}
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

        <form onSubmit={handleSubmit} className="relative space-y-4 p-6">
          {/* Row 1: Name & Code */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-yellow-500/20">
                  <User className="h-3.5 w-3.5 text-yellow-400" />
                </div>
                <Label className="text-sm font-medium text-white/90">ကျောင်းသားအမည်</Label>
              </div>
              <input
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-xl transition-all focus:border-emerald-500 focus:bg-white/10 focus:outline-none"
                placeholder="ကျောင်းသားအမည် ထည့်ရန်"
              />
              {errors.name && (
                <div className="flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.name}</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-500/20">
                  <Hash className="h-3.5 w-3.5 text-blue-400" />
                </div>
                <Label className="text-sm font-medium text-white/90">ကျောင်းသားနံပါတ်</Label>
              </div>
              <input
                value={formData.code}
                onChange={(e) => handleInputChange('code', e.target.value)}
                className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-xl transition-all focus:border-emerald-500 focus:bg-white/10 focus:outline-none"
                placeholder="ကျောင်းသားနံပါတ် ထည့်ရန်"
              />
              {errors.code && (
                <div className="flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.code}</span>
                </div>
              )}
            </div>
          </div>

          {/* Row 2: User & Course */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-purple-500/20">
                  <MapPin className="h-3.5 w-3.5 text-purple-400" />
                </div>
                <Label className="text-sm font-medium text-white/90">မြို့နယ်</Label>
              </div>
              <Select value={formData.township_id} onValueChange={handleUserChange}>
                <SelectTrigger
                  className="h-[42px] border-white/20 bg-white/5 text-sm text-white backdrop-blur-xl focus:border-emerald-500 focus:ring-emerald-500"
                >
                  <SelectValue placeholder="မြို့နယ်ရွေးချယ်ပါ" />
                </SelectTrigger>
                <SelectContent className="border-white/20 bg-white/5 text-white backdrop-blur-xl">
                  {townships.map((township) => (
                    <SelectItem key={township._id} value={township._id}>
                      {' '}
                      {`${township.name}${township.branch ? ` (${township.branch})` : ''}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.township_id && (
                <div className="flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.township_id}</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500/20">
                  <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <Label className="text-sm font-medium text-white/90">သင်တန်းများ</Label>
              </div>
              <Select
                value={formData.course_id}
                onValueChange={(val) => handleInputChange('course_id', val)}
                disabled={!formData.township_id}
              >
                <SelectTrigger
                  className="h-[42px] border-white/20 bg-white/5 text-sm text-white backdrop-blur-xl focus:border-emerald-500 focus:ring-emerald-500"
                >
                  <SelectValue placeholder="သင်တန်းရွေးချယ်ပါ" />
                </SelectTrigger>
                <SelectContent className="border-white/20 bg-black/80 text-white backdrop-blur-xl">
                  {selectedCourses.length > 0 ? (
                    selectedCourses.map((c) => (
                      <SelectItem key={c._id} value={c._id}>
                        {c.title || c.name}
                      </SelectItem>
                    ))
                  ) : (
                    <div className="px-3 py-2 text-xs text-white/60">သင်တန်းမရှိပါ</div>
                  )}
                </SelectContent>
              </Select>
              {errors.course_id && (
                <div className="flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.course_id}</span>
                </div>
              )}
            </div>
          </div>

          {/* Row 3: Status & Enrollment Date */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-cyan-500/20">
                  <Target className="h-3.5 w-3.5 text-cyan-400" />
                </div>
                <Label className="text-sm font-medium text-white/90">ပြီးစီးမှု အခြေအနေ</Label>
              </div>
              <Select
                value={formData.status}
                onValueChange={(val) => handleInputChange('status', val)}
              >
                <SelectTrigger className="h-[42px] border-white/20 bg-white/5 text-sm text-white backdrop-blur-xl">
                  <SelectValue placeholder="အခြေအနေရွေးချယ်ပါ" />
                </SelectTrigger>
                <SelectContent className="border-white/20 bg-black/80 text-white backdrop-blur-xl">
                  <SelectItem value="incomplete">မပြီးစီးသေး</SelectItem>
                  <SelectItem value="complete">ပြီးစီးပြီ</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-orange-500/20">
                  <Calendar className="h-3.5 w-3.5 text-orange-400" />
                </div>
                <Label className="text-sm font-medium text-white/90">စာရင်းသွင်းသည့်နေ့</Label>
              </div>
              <input
                type="date"
                value={formData.created_at}
                onChange={(e) => handleInputChange('created_at', e.target.value)}
                className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-xl transition-all focus:border-emerald-500 focus:bg-white/10 focus:outline-none"
                placeholder="စာရင်းသွင်းသည့်နေ့ ထည့်ရန်"
              />
              {errors.created_at && (
                <div className="flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.created_at}</span>
                </div>
              )}
            </div>
          </div>
          {/* Actions */}
          <div className="flex gap-3 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex flex-1 items-center justify-center gap-2 border-white/20 bg-white/5 py-2.5 text-sm text-white/80 backdrop-blur-xl"
            >
              <X className="h-4 w-4" />
              ပယ်ဖျက်ခြင်း
            </Button>
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="flex flex-1 items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 py-2.5 text-sm text-white shadow-lg shadow-emerald-500/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {mutation.isPending ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  သိမ်းဆည်းနေသည်...
                </>
              ) : isEditing ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  ကျောင်းသားကို ပြင်ဆင်မည်
                </>
              ) : (
                <>
                  <BookOpen className="h-4 w-4" />
                  ကျောင်းသား စာရင်းသွင်းမည်
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
