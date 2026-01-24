import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
// import { fetchStudents } from "@/api/students/getStudents";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getStudents } from '@/api/students/students';
import {generatePaginationButtons} from '@/components/common/pagination'
import { 
  Search, 
  Plus, 
  GraduationCap,
  Loader2,
  Filter,
  FileUp,
  FileDown,
  Printer,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// import { toast } from 'sonner';
import StudentForm from '@/components/students/StudentForm';
import StudentTable from '@/components/students/StudentTable';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const textColor = "#FF9B00";
export default function Students() {
  // const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deleteStudent, setDeleteStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;
  // const [error, setError] = useState(null);

  const { data: students = [], isLoading } = useQuery({
    queryKey: ['students'],
    queryFn: async () => {
      const res = await getStudents();
      return res.data;
    },
  });
  // const deleteMutation = useMutation({
  //   mutationFn: (id) => base44.entities.Student.delete(id),
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({ queryKey: ['students'] });
  //     toast.success('Student deleted successfully');
  //     setDeleteStudent(null);
  //   },
  // });

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch = 
        student.code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.user_id.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.course_id.name?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || student.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [students, searchQuery, statusFilter]);

  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * studentsPerPage;
    const endIndex = startIndex + studentsPerPage;
    return filteredStudents.slice(startIndex, endIndex);
  }, [filteredStudents, currentPage, studentsPerPage]);

  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  const handleEdit = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  return (
    <div className="space-y-4 pt-3">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {/* LEFT SIDE: Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <span className="flex items-center gap-3">
             <GraduationCap className="w-5 h-5 flex-shrink-0" style={{ color: textColor }} />
                <h1 className="text-[1.2rem] font-bold tracking-tight" style={{ color: textColor }}>
                  ကျောင်းသားစာရင်း
                </h1>
             </span>
        </div>

        {/* RIGHT SIDE: Action Icons */}
        <div className="flex items-center gap-2 justify-end">
          <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
               <Input
                  placeholder="ရှာဖွေရန်..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                 className="pl-10 bg-white/5 backdrop-blur-xl border-[#2EE6C5]/20 text-[#FF9B00] placeholder-slate-500 focus:ring-[#2EE6C5]/30 focus:border-[#2EE6C5]/30"
              />
              {/* <Input
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 bg-white/5 backdrop-blur-xl border-white/10 text-white placeholder-slate-500 focus:ring-blue-500/50 focus:border-blue-500/50"
              /> */}
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40 bg-white/5 backdrop-blur-xl border-[#2EE6C5]/20 text-[#FF9B00] text-slate-500">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-white/5 backdrop-blur-xl border-[#2EE6C5]/20">
                <SelectItem value="all" className="text-white hover:bg-white/10 focus:bg-white/10 focus:text-white">All Status</SelectItem>
                <SelectItem value="complete" className="text-emerald-400 hover:bg-emerald-500/20 focus:bg-emerald-500/20 focus:text-emerald-300">Completed</SelectItem>
                <SelectItem value="incomplete" className="text-yellow-400 hover:bg-yellow-500/20 focus:bg-yellow-500/20 focus:text-yellow-300">Incomplete</SelectItem>
              </SelectContent>
            </Select>
          <Button
            size="icon"
            variant="outline"
            className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300"
          >
            <FileUp className="w-4 h-4" />
          </Button>

          <Button
            size="icon"
            variant="outline"
            className="border-cyan-500/30 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300"
          >
            <FileDown className="w-4 h-4" />
          </Button>

          <Button
            size="icon"
            variant="outline"
            className="border-purple-500/30 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 hover:text-purple-300"
          >
            <Printer className="w-4 h-4" />
          </Button>

          <Button
            size="icon"
            onClick={() => setShowForm(true)}
             className="bg-[#FF9B00] hover:bg-[#e68a00] text-white border-0 shadow-lg shadow-[#FF9B00]/20"
            // className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white border-0 shadow-lg shadow-indigo-500/20"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>


      {/* Table */}
       {/* <TableRow className="border-white/10 hover:bg-transparent"></TableRow> */}
<Card className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden hover:bg-transparent">
  {isLoading ? (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
    </div>
  ) : filteredStudents.length > 0 ? (
    <>
      <StudentTable 
        students={paginatedStudents}
        onEdit={handleEdit}
        onDelete={setDeleteStudent}
      />
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
          <div className="text-sm text-slate-300">
            အသုံးပြုသူ {filteredStudents.length}  ဦးအနက် {((currentPage - 1) * studentsPerPage) + 1}  မှ {Math.min(currentPage * studentsPerPage, filteredStudents.length)}  အထိ ပြသထားသည်
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="bg-white/10 border-white/10 text-slate-300 hover:bg-[#2EE6C5]/20 hover:text-white disabled:opacity-50"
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
                    variant={currentPage === item ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(Number(item))}
                    className={currentPage === item 
                      ? "bg-[#FF9B00] text-white border-0 hover:bg-[#FF9B00]/50 hover:text-white" 
                      : "bg-white/10 border-white/10 text-slate-300 hover:bg-[#2EE6C5]/20 hover:text-white"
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
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="bg-white/10 border-white/10 text-slate-300 hover:bg-[#2EE6C5]/20 hover:text-white disabled:opacity-50"
            >
              အနောက်သို့
            </Button>
          </div>
        </div>
      )}
    </>
  ) : (
    <div className="text-center py-20">
      <GraduationCap className="w-16 h-16 mx-auto mb-4 text-slate-600" />
      <h3 className="text-xl font-semibold text-white mb-2">ကျောင်းသားစာရင်း မရှိပါ
      </h3>
      <p className="text-slate-400 mb-6">
        {searchQuery || statusFilter !== 'all' 
          ? 'တခြားကျောင်းသားစာရင်း ရှာဖွေမှု့ကို စတင်တပါ' 
          : 'ကျောင်းသားစာရင် သွင်းမယ်'}
      </p>
      {!searchQuery && statusFilter === 'all' && (
        <Button
          onClick={() => setShowForm(true)}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          အကျောင်းသား အသစ်သွင်းမယ်
        </Button>
      )}
    </div>
  )}
</Card>

      {/* Student Form Modal */}
      {showForm && (
        <StudentForm 
          student={editingStudent}
          onClose={handleCloseForm}
        />
      )}

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteStudent} onOpenChange={() => setDeleteStudent(null)}>
        <AlertDialogContent className="bg-slate-900 border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Delete Student</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              Are you sure you want to delete {deleteStudent?.first_name} {deleteStudent?.last_name}? 
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-white/10 text-slate-300 hover:bg-white/10 hover:text-white">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              // onClick={() => deleteMutation.mutate(deleteStudent?.id)}
              className="bg-rose-600 hover:bg-rose-700 text-white"
            >
              {/* {deleteMutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                'Delete'
              )} */}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}