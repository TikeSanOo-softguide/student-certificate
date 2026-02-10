import React, { useState, useMemo, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getStudents, deleteStudentApi } from '@/api/students/students';
import { generatePaginationButtons } from '@/components/common/pagination';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toastSuccess, toastError } from '@/components/notification/notification';
import { pdfGenerate } from '@/api/pdf/pdfGenerate';
import { getExportExcel, getImportExcel } from '@/api/excel/getExport';
import {
  Search,
  Plus,
  GraduationCap,
  Loader2,
  FileUp,
  FileDown,
  Printer,
  Trash2,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import StudentForm from '@/components/students/StudentForm';
import StudentTable from '@/components/students/StudentTable';
import StudentViewForm from '@/components/students/StudentViewForm';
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

const textColor = '#FF9B00';

export default function Students() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);

  // Consolidated state for confirmation dialogs
  const [confirmationDialog, setConfirmationDialog] = useState({
    open: false,
    type: null, // 'delete-single' | 'delete-multiple' | 'print-single' | 'print-multiple'
    data: null, // student object for single, null for multiple
    title: '',
    description: '',
    actionButtonText: '',
    actionButtonVariant: '',
  });

  const fileInputRef = useRef(null);
  const studentsPerPage = 10;

  const { data: students = [], isLoading } = useQuery({
    queryKey: ['students'],
    queryFn: async () => {
      const res = await getStudents();
      return res.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (userIds) => deleteStudentApi(userIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toastSuccess(
        'ကျောင်းသား ပယ်ဖျက်ခြင်း',
        'ကျောင်းသားရဲ့ အချက်အလက်များကို အောင်မြင်စွာ ပယ်ဖျက်ပြီးပါပြီ။'
      );
    },
    onError: (error) => {
      toastError(
        'ကျောင်းသား ပယ်ဖျက်ခြင်း',
        error?.response?.data?.message || 'ကျောင်းသားရဲ့ အချက်အလက်များကို ပယ်ဖျက်ခြင်းမအောင်မြင်ပါ။'
      );
    },
  });

  const exportStudentsMutation = useMutation({
    mutationFn: async () => {
      const res = await getExportExcel();
      return res.data;
    },
    onSuccess: (blob) => {
      if (!(blob instanceof Blob)) {
        return;
      }
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const today = new Date().toISOString().split('T')[0];
      link.download = `students-${today}.xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toastSuccess(
        'ကျောင်းသား စာရင်း',
        'ကျောင်းသား စာရင်းကို အောင်မြင်စွာ Excel ထုတ်ပေးပြီးပါပြီ။'
      );
    },
    onError: (error) => {
      toastError(
        'ကျောင်းသား စာရင်း',
        error?.response?.data?.message || 'ကျောင်းသား စာရင်းကို Excel ထုတ်ခြင်းမအောင်မြင်ပါ။'
      );
    },
  });

  const importStudentsMutation = useMutation({
    mutationFn: (file) => getImportExcel(file),
    onSuccess: (res) => {
      toastSuccess(
        'Excel Import လုပ်ခြင်း',
        `${res.data.count} ယောက် students ကို အောင်မြင်စွာ import လုပ်ပြီးပါပြီ`
      );
      queryClient.invalidateQueries({ queryKey: ['students'] });
    },
    onError: (error) => {
      toastError('Excel လုပ်ခြင်း', error.response?.data?.message || 'Excel import မအောင်မြင်ပါ');
    },
  });
  const printStudentsMutation = useMutation({
    mutationFn: (studentData) => pdfGenerate({ data: studentData }), // send student data to backend
    onSuccess: (res) => {
      // res should be a blob from backend
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      window.open(url);

      // Revoke object URL after 10 seconds
      // setTimeout(() => window.URL.revokeObjectURL(url), 10000);

      toastSuccess(
        'PDF ပုံနှိပ်ခြင်း',
        'ကျောင်းသားအချက်အလက်များကို PDF အဖြစ် အောင်မြင်စွာ ပုံနှိပ်ပြီးပါပြီ။'
      );

      // Optionally refresh data
      queryClient.invalidateQueries({ queryKey: ['students'] });
    },
    onError: (err) => {
      toastError('PDF ပုံနှိပ်ခြင်း', err?.response?.data?.message || 'PDF ပုံနှိပ်ခြင်း မအောင်မြင်ပါ။');
    },
  });

  // Function to show confirmation dialog
  const showConfirmationDialog = (type, data = null) => {
    const dialogConfigs = {
      'delete-single': {
        title: 'ကျောင်းသား ဖျက်မည်',
        description: `သင် ${data?.name} (${data?.code}) ကိုဖျက်မည်မှာ သေချာပါသလား? ဒီလုပ်ဆောင်ချက်ကို ပြန်လည်မရနိုင်ပါ။`,
        actionButtonText: 'ဖျက်မည်',
        actionButtonVariant: 'destructive',
      },
      'delete-multiple': {
        title: 'ရွေးချယ်ထားသည့် ကျောင်းသားများ ဖျက်မည်',
        description: `ရွေးထားသော ${selectedIds.length} ဦးကို ဖျက်မည်မှာ သေချာပါသလား? ဒီလုပ်ဆောင်ချက်ကို ပြန်လည်မရနိုင်ပါ။`,
        actionButtonText: 'ဖျက်မည်',
        actionButtonVariant: 'destructive',
      },
      'print-single': {
        title: 'ကျောင်းသား အချက်အလက် ပုံနှိပ်မည်',
        description: `သင် ${data?.name} (${data?.code}) ရဲ့ အချက်အလက်များကို PDF ပုံနှိပ်မည်မှာ သေချာပါသလား?`,
        actionButtonText: 'ပုံနှိပ်မည်',
        actionButtonVariant: 'primary',
      },
      'print-multiple': {
        title: 'ရွေးချယ်ထားသည့် ကျောင်းသားများ ပုံနှိပ်မည်',
        description: `ရွေးထားသော ${selectedIds.length} ဦးရဲ့ အချက်အလက်များကို PDF ပုံနှိပ်မည်မှာ သေချာပါသလား?`,
        actionButtonText: 'ပုံနှိပ်မည်',
        actionButtonVariant: 'primary',
      },
    };

    setConfirmationDialog({
      open: true,
      type,
      data,
      ...dialogConfigs[type],
    });
  };

  // Function to handle confirmed action
  const handleConfirmedAction = () => {
    const { type, data } = confirmationDialog;

    switch (type) {
      case 'delete-single':
        deleteMutation.mutate([data._id]);
        break;
      case 'delete-multiple':
        deleteMutation.mutate(selectedIds);
        break;
      case 'print-single':
        handlePrint([data._id]);
        break;
      case 'print-multiple':
        handlePrint(selectedIds);
        break;
      default:
        break;
    }

    // Close dialog
    setConfirmationDialog({ ...confirmationDialog, open: false });
  };

  // Print function (updated to accept student IDs)
  const handlePrint = async (studentIds) => {
    const studentData = students
      .filter((student) => studentIds.includes(student._id))
      .map((student) => ({
        id: student._id,
        code: student.code || '',
        name: student.name || '',
        city: student.township_id?.name || '',
        course: student.course_id?.name || '',
        description: student?.course_id?.description,
        status: student.status || '',
      }));
    printStudentsMutation.mutate(studentData);
  };

  // Event handlers (updated to use confirmation dialog)
  const handleDelete = (student) => {
    if (!student) return;
    showConfirmationDialog('delete-single', student);
  };

  const handlePrintSingle = (student) => {
    if (!student) return;
    showConfirmationDialog('print-single', student);
  };

  const handleBulkDelete = () => {
    if (selectedIds.length === 0) {
      toastError('အချက်ပြမှု', 'ကျေးဇူးပြု၍ အနည်းဆုံး ကျောင်းသားတစ်ဦးကို ရွေးချယ်ပါ။');
      return;
    }
    showConfirmationDialog('delete-multiple');
  };

  const handleBulkPrint = () => {
    if (selectedIds.length === 0) {
      toastError('အချက်ပြမှု', 'ကျေးဇူးပြု၍ အနည်းဆုံး ကျောင်းသားတစ်ဦးကို ရွေးချယ်ပါ။');
      return;
    }
    showConfirmationDialog('print-multiple');
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleView = (student) => {
    setViewingStudent(student);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  const handleExportExcel = () => {
    exportStudentsMutation.mutate();
  };

  const handleImportExcelChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    importStudentsMutation.mutate(file);
  };

  const handleImportExcel = () => {
    fileInputRef.current?.click();
  };

  // Memoized calculations
      const filteredStudents = useMemo(() => {
        return students?.filter((student) => {
          const matchesSearch =
            student.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.code?.toLowerCase().includes(searchQuery.toLowerCase());
            student.township_id?.name?.toLowerCase().includes(searchQuery.toLowerCase());
            student.course_id?.name?.toLowerCase().includes(searchQuery.toLowerCase());
          return matchesSearch;
        });
      }, [searchQuery, students]);

  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * studentsPerPage;
    const endIndex = startIndex + studentsPerPage;
    return filteredStudents.slice(startIndex, endIndex);
  }, [filteredStudents, currentPage, studentsPerPage]);

  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  return (
    <div className="space-y-4 pt-3">
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* LEFT SIDE: Search + Filter */}
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <span className="flex items-center gap-3">
            <GraduationCap className="h-5 w-5 flex-shrink-0" style={{ color: textColor }} />
            <h1 className="text-[1.2rem] font-bold tracking-tight" style={{ color: textColor }}>
              ကျောင်းသားစာရင်း
            </h1>
          </span>
        </div>

        {/* RIGHT SIDE: Action Icons */}
        <div className="flex items-center justify-end gap-2">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <Input
              placeholder="ရှာဖွေရန်..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-[#2EE6C5]/20 bg-white/5 pl-10 text-[#FF9B00] placeholder-slate-500 backdrop-blur-xl focus:border-[#2EE6C5]/30 focus:ring-[#2EE6C5]/30"
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full border-[#2EE6C5]/20 bg-white/5 text-[#FF9B00] text-slate-500 backdrop-blur-xl sm:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="border-[#2EE6C5]/20 bg-white/5 backdrop-blur-xl">
              <SelectItem
                value="all"
                className="text-white hover:bg-white/10 focus:bg-white/10 focus:text-white"
              >
                All Status
              </SelectItem>
              <SelectItem
                value="complete"
                className="text-emerald-400 hover:bg-emerald-500/20 focus:bg-emerald-500/20 focus:text-emerald-300"
              >
                Completed
              </SelectItem>
              <SelectItem
                value="imcomplete"
                className="text-yellow-400 hover:bg-yellow-500/20 focus:bg-yellow-500/20 focus:text-yellow-300"
              >
                Incomplete
              </SelectItem>
            </SelectContent>
          </Select>

          {/* Bulk Delete Button */}
          <Button
            size="icon"
            variant="outline"
            onClick={handleBulkDelete}
            className="border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300"
          >
            <Trash2 className="h-4 w-4" />
          </Button>

          {/* Import Excel */}
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            onChange={handleImportExcelChange}
            accept=".xlsx, .xls"
          />
          <Button
            size="icon"
            variant="outline"
            className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300"
            onClick={handleImportExcel}
          >
            <FileUp className="h-4 w-4" />
          </Button>

          {/* Export Excel */}
          <Button
            size="icon"
            variant="outline"
            className="border-cyan-500/30 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300"
            onClick={handleExportExcel}
          >
            <FileDown className="h-4 w-4" />
          </Button>

          {/* Bulk Print */}
          <Button
            size="icon"
            variant="outline"
            onClick={handleBulkPrint}
            className="border-purple-500/30 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 hover:text-purple-300"
          >
            <Printer className="h-4 w-4" />
          </Button>

          {/* Add New Student */}
          <Button
            size="icon"
            onClick={() => setShowForm(true)}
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
        ) : filteredStudents.length > 0 ? (
          <>
            <StudentTable
              students={paginatedStudents}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onPrint={handlePrintSingle} // Updated to use single print
              onSelectionChange={(ids) => setSelectedIds(ids)}
            />
            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <div className="text-sm text-slate-300">
                  အသုံးပြုသူ {filteredStudents.length} ဦးအနက်{' '}
                  {(currentPage - 1) * studentsPerPage + 1} မှ{' '}
                  {Math.min(currentPage * studentsPerPage, filteredStudents.length)} အထိ ပြသထားသည်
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
                    {generatePaginationButtons(currentPage, totalPages).map((item, index) => {
                      if (item === '...') {
                        return (
                          <span key={`ellipsis-${index}`} className="px-2 text-slate-400">
                            ...
                          </span>
                        );
                      }
                      return (
                        <Button
                          key={`page-${item}`}
                          variant={currentPage === item ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setCurrentPage(Number(item))}
                          className={
                            currentPage === item
                              ? 'border-0 bg-[#FF9B00] text-white hover:bg-[#FF9B00]/50 hover:text-white'
                              : 'border-white/10 bg-white/10 text-slate-300 hover:bg-[#2EE6C5]/20 hover:text-white'
                          }
                        >
                          {item}
                        </Button>
                      );
                    })}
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
            <GraduationCap className="mx-auto mb-4 h-16 w-16 text-slate-600" />
            <h3 className="mb-2 text-xl font-semibold text-white">ကျောင်းသားစာရင်း မရှိပါ</h3>
            <p className="mb-6 text-slate-400">
              {searchQuery || statusFilter !== 'all'
                ? 'တခြားကျောင်းသားစာရင်း ရှာဖွေမှု့ကို စတင်ပါ'
                : 'ကျောင်းသားစာရင် သွင်းမယ်'}
            </p>
            {!searchQuery && statusFilter === 'all' && (
              <Button
                onClick={() => setShowForm(true)}
                className="border-0 bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600"
              >
                <Plus className="mr-2 h-4 w-4" />
                ကျောင်းသား အသစ်သွင်းမယ်
              </Button>
            )}
          </div>
        )}
      </Card>

      {/* Student Form Modal */}
      {showForm && <StudentForm student={editingStudent} onClose={handleCloseForm} />}
      {viewingStudent && (
        <StudentViewForm student={viewingStudent} onClose={() => setViewingStudent(null)} />
      )}

      {/* Consolidated Confirmation Dialog */}
      <AlertDialog
        open={confirmationDialog.open}
        onOpenChange={(open) => {
          if (!open) {
            setConfirmationDialog({ ...confirmationDialog, open: false });
          }
        }}
      >
        <AlertDialogContent className="rounded-2xl border border-emerald-400/30 bg-emerald-950/30 text-white shadow-lg backdrop-blur-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-semibold text-white">
              {confirmationDialog.title}
            </AlertDialogTitle>
            <AlertDialogDescription className="mt-2 text-emerald-200">
              {confirmationDialog.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4 flex justify-end gap-2">
            <AlertDialogCancel
              className="rounded-lg border border-emerald-400/20 bg-emerald-900/20 px-4 py-2 text-white transition-all hover:bg-emerald-800/30"
              onClick={() => setConfirmationDialog({ ...confirmationDialog, open: false })}
            >
              ပယ်ဖျက်မည်
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmedAction}
              className={`rounded-lg px-4 py-2 text-white transition-all ${
                confirmationDialog.actionButtonVariant === 'destructive'
                  ? 'bg-rose-500/80 hover:bg-rose-600/90'
                  : 'bg-purple-500/80 hover:bg-purple-600/90'
              }`}
            >
              {confirmationDialog.actionButtonText}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
