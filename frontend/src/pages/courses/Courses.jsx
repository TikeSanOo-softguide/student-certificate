import React, { useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getCoursesApi, deleteCourseApi } from '@/api/courses/courses';
import { useQuery } from '@tanstack/react-query';
import { Search, Plus, BookOpen, Loader2 } from 'lucide-react';
import CourseTable from '@/components/cousres/CourseTable';
import CoureseViewForm from '@/components/cousres/CourseViewForm';
import CourseForm from '@/components/cousres/CourseForm';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toastSuccess, toastError } from '@/components/notification/notification';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewCourse, setViewCourse] = useState(null);
  const [editCourse, setEditCourse] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteCourse, setDeleteCourse] = useState(null);
  const coursesPerPage = 10;
  const textColor = '#FF9B00';
  const queryClient = useQueryClient();
  const {
    data: courses = [],
    isLoading
  } = useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const res = await getCoursesApi();
      return res.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (townshipId) => deleteCourseApi(townshipId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      setDeleteCourse(null);
      toastSuccess(
        'သင်တန်း ပယ်ဖျက်ခြင်း',
        'သင်တန်းအချက်အလက်များကို အောင်းမြင်စွာ ပယ်ဖျက်ပြီးပါပြီ။'
      );
    },
    onError: (error) => {
      toastError(
        'သင်တန်း ပယ်ဖျက်ခြင်း',
        error?.response?.data?.message || 'သင်တန်းရဲ့ အချက်အလက်များကို  ပယ်ဖျက်ခြင်းမအောင်မြင်ပါ။'
      );
    },
  });

    const filteredCourses = useMemo(() => {
      return courses?.filter((course) => {
        const matchesSearch =
          course.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.description?.toLowerCase().includes(searchQuery.toLowerCase());
          course.township?.name?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSearch;
      });
    }, [courses, searchQuery]);

  const paginatedCourses = useMemo(() => {
    const startIndex = (currentPage - 1) * coursesPerPage;
    const endIndex = startIndex + coursesPerPage;
    return filteredCourses.slice(startIndex, endIndex);
  }, [filteredCourses, currentPage, coursesPerPage]);

  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);

  const handleEdit = (course) => {
    setEditCourse(course);
    setShowForm(true);
    // Edit functionality
  };

  const handleAddNew = () => {
    setEditCourse(null);
    setShowForm(true);
    // Edit functionality
  };

  const handleDelete = (course) => {
    setDeleteCourse(course);
  };
  const handleView = (course) => {
    setViewCourse(course);
  };
  const handleCloseForm = () => {
    setShowForm(false);
    setEditCourse(null);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        {/* Left side - h1 */}
        <span className="flex items-center gap-3">
          <BookOpen className="h-5 w-5 flex-shrink-0" style={{ color: textColor }} />
          <h1 className="text-[1.2rem] font-bold tracking-tight" style={{ color: textColor }}>
            သင်တန်းစာရင်း
          </h1>
        </span>

        {/* Right side - Search and button */}
        <div className="flex items-center gap-3">
          {/* Input */}
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <Input
              placeholder="ရှာဖွေရန်..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-[#2EE6C5]/20 bg-white/5 pl-10 text-slate-300 placeholder-slate-500 backdrop-blur-xl focus:border-[#2EE6C5]/30 focus:ring-[#2EE6C5]/30"
            />
          </div>

          {/* + Button */}
          <Button
            size="icon"
            onClick={handleAddNew}
            className="border-0 bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Table */}
      <Card className="overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-transparent">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-400" />
          </div>
        ) : filteredCourses.length > 0 ?  (
          <>
            <CourseTable
              courses={paginatedCourses}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <div className="text-sm text-slate-300">
                  အသုံးပြုသူ {filteredCourses.length} ဦးအနက်{' '}
                  {(currentPage - 1) * coursesPerPage + 1} မှ{' '}
                  {Math.min(currentPage * coursesPerPage, filteredCourses.length)} အထိ ပြသထားသည်
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="border-white/10 bg-white/10 text-slate-300 hover:bg-[#2EE6C5]/20 hover:text-white disabled:opacity-50"
                  >
                    အရှေ့သို့
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={currentPage === page ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className={
                          currentPage === page
                            ? 'border-0 bg-[#FF9B00] text-white hover:bg-[#FF9B00]/50 hover:text-white'
                            : 'border-white/10 bg-white/10 text-slate-300 hover:bg-[#2EE6C5]/20 hover:text-white'
                        }
                      >
                        {page}
                      </Button>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="border-white/10 bg-white/10 text-slate-300 hover:bg-[#2EE6C5]/20 hover:text-white disabled:opacity-50"
                  >
                    အနောက်သို့
                  </Button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="py-20 text-center">
            <BookOpen className="mx-auto mb-4 h-16 w-16 text-slate-600" />
            <h3 className="mb-2 text-xl font-semibold text-white">သင်တန်းစာရင်း မရှိပါ</h3>
             <p className="mb-6 text-slate-400">
              {searchQuery
                ? 'တခြားသင်တန်စာရင်း ရှာဖွေမှု့ကို စတင်ပါ'
                : 'သင်တန်:စာရင်: သွင်းမယ်'}
            </p>
            {!searchQuery && filteredCourses?.length === 0  && (
              <Button
                onClick={() => setShowForm(true)}
                className="border-0 bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600"
              >
                <Plus className="mr-2 h-4 w-4" />
                သင်တန်: အသစ်သွင်းမယ်
              </Button>
            )}
          </div>
        )}
      </Card>

      {/* Modals */}
      {showForm && <CourseForm course={editCourse} onClose={handleCloseForm} />}

      {viewCourse && <CoureseViewForm course={viewCourse} onClose={() => setViewCourse(null)} />}

      <AlertDialog open={!!deleteCourse} onOpenChange={() => setDeleteCourse(null)}>
        <AlertDialogContent className="rounded-2xl border border-emerald-400/30 bg-emerald-950/30 text-white shadow-lg backdrop-blur-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-semibold text-white">
              သင်တန်းကိုဖျက်မည်
            </AlertDialogTitle>
            <AlertDialogDescription className="mt-2 text-emerald-200">
              သင် {deleteCourse?.name || deleteCourse?.title} ကိုဖျက်မည်မှာ သေချာပါသလား?
              ဒီလုပ်ဆောင်ချက်ကို ပြန်လည်မရနိုင်ပါ။
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4 flex justify-end gap-2">
            <AlertDialogCancel className="rounded-lg border border-emerald-400/20 bg-emerald-900/20 px-4 py-2 text-white transition-all hover:bg-emerald-800/30">
              ပယ်ဖျက်မည်
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteMutation.mutate(deleteCourse._id)}
              className="rounded-lg bg-rose-500/80 px-4 py-2 text-white transition-all hover:bg-rose-600/90"
            >
              ဖျက်မည်
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
