import React, { useState } from 'react';
// import { useMutation, useQueryClient } from '@tanstack/react-query';
// import studentsData from "@/Entities/students/Students.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Loader2, UserPlus } from 'lucide-react';
// import { fetchStudents } from "@/api/students/getStudents";
// import { toast } from 'sonner';

export default function StudentForm({ onClose, student = null }) {
  // const queryClient = useQueryClient();
  const isEditing = !!student;

  const [formData, setFormData] = useState({
    first_name: student?.first_name || '',
    last_name: student?.last_name || '',
    email: student?.email || '',
    phone: student?.phone || '',
    course: student?.course || '',
    status: student?.status || 'active',
    enrollment_date: student?.enrollment_date || new Date().toISOString().split('T')[0],
  });

  // const mutation = useMutation({
  //   mutationFn: (data) => {
  //     if (isEditing) {
  //       return studentsData.update(student.id, data);
  //     }
  //     return studentsData.create(data);
  //   },
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({ queryKey: ['students'] });
  //     toast.success(isEditing ? 'Student updated successfully' : 'Student created successfully');
  //     onClose();
  //   },
  // });

  const handleSubmit = (e) => {
    e.preventDefault();
    // mutation.mutate(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">
                {isEditing ? 'Edit Student' : 'New Student'}
              </h2>
              <p className="text-sm text-slate-400">
                {isEditing ? 'Update student information' : 'Add a new student to the system'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">Student Name</Label>
              <Input
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                placeholder="John"
                required
                className="bg-white/5 border-white/10 text-white placeholder-slate-500 focus:ring-blue-500/50 focus:border-blue-500/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">Student Code</Label>
              <Input
                value={formData.studentCode}
                onChange={(e) => setFormData({ ...formData, studentCode: e.target.value })}
                placeholder="Doe"
                required
                className="bg-white/5 border-white/10 text-white placeholder-slate-500 focus:ring-blue-500/50 focus:border-blue-500/50"
              />
            </div>
          </div>

          {/* <div className="space-y-2">
            <Label className="text-slate-300">Email</Label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="john@example.com"
              required
              className="bg-white/5 border-white/10 text-white placeholder-slate-500 focus:ring-blue-500/50 focus:border-blue-500/50"
            />
          </div> */}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">User</Label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 234 567 890"
                className="bg-white/5 border-white/10 text-white placeholder-slate-500 focus:ring-blue-500/50 focus:border-blue-500/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">Course</Label>
              <Input
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                placeholder="Computer Science"
                className="bg-white/5 border-white/10 text-white placeholder-slate-500 focus:ring-blue-500/50 focus:border-blue-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-white/10">
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="graduated">Graduated</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">Enrollment Date</Label>
              <Input
                type="date"
                value={formData.enrollment_date}
                onChange={(e) => setFormData({ ...formData, enrollment_date: e.target.value })}
                className="bg-white/5 border-white/10 text-white focus:ring-blue-500/50 focus:border-blue-500/50"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              Cancel
            </Button>
            {/* <Button
              type="submit"
              // disabled={mutation.isPending}
              className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0"
            >
              {mutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                isEditing ? 'Update Student' : 'Create Student'
              )}
            </Button> */}
          </div>
        </form>
      </div>
    </div>
  );
}