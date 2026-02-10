import React, { useState } from 'react';
import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Eye,
  Edit2,
  Trash2,
  Printer,
  GraduationCap,
  FileDigit,
  BookOpen,
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  Calendar,
  CalendarPlus,
  Settings,
} from 'lucide-react';

const getInitials = (text) => {
  return (text.match(/\b\w/g) || []).map((letter) => letter.toUpperCase()).join('');
};
const changeName = (text) => {
  return text
    .toLowerCase()
    .split(' ')
    .filter((word) => word)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export default function StudentTable({
  students,
  onEdit,
  onView,
  onDelete,
  onPrint,
  onSelectionChange,
}) {
  const [selectedRows, setSelectedRows] = useState(new Set());

  const handleSelectAll = (checked) => {
    const allIds = checked ? new Set(students.map((s) => s._id)) : new Set();
    setSelectedRows(allIds);
    onSelectionChange?.([...allIds]); // send array to parent
  };

  const handleSelectRow = (id, checked) => {
    const newSelected = new Set(selectedRows);
    if (checked) newSelected.add(id);
    else newSelected.delete(id);
    setSelectedRows(newSelected);
    onSelectionChange?.([...newSelected]); // send array to parent
  };

  const isAllSelected = students.length > 0 && selectedRows.size === students.length;
  const isIndeterminate = selectedRows.size > 0 && selectedRows.size < students.length;

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="h-14 border-white/10 transition-colors hover:bg-white/[0.03]">
            <TableHead className="w-12 font-bold text-slate-300">
              <div className="flex items-center justify-center">
                <Checkbox
                  checked={isAllSelected}
                  onCheckedChange={handleSelectAll}
                  className={`border-white/20 data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500 ${isIndeterminate ? 'border-blue-500 bg-blue-500/50' : ''} `}
                />
              </div>
            </TableHead>
            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center gap-2 pl-6">
                <GraduationCap className="h-4 w-4 text-blue-400" />
                <span>ကျောင်းသားအမည်</span>
              </div>
            </TableHead>
            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center justify-center gap-2">
                <FileDigit className="h-4 w-4 text-cyan-400" />
                <span>ကျောင်းသားနံပါတ်</span>
              </div>
            </TableHead>
            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-emerald-400" />
                <span>သင်တန်း</span>
              </div>
            </TableHead>
            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span>မြို့နယ်အမည်</span>
              </div>
            </TableHead>
            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle className="h-4 w-4 text-purple-400" />
                <span>ပြီးစီးမှု</span>
              </div>
            </TableHead>
            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-rose-400" />
                <span>တတ်ရောက်သည့်နေ့</span>
              </div>
            </TableHead>
            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center gap-2">
                <CalendarPlus className="h-4 w-4 text-indigo-400" />
                <span>စာရင်းသွင်းသည့်နေ့</span>
              </div>
            </TableHead>
            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center gap-2">
                <Settings className="h-4 w-4 text-slate-400" />
                <span>လုပ်ဆောင်ချက်များ</span>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow
              key={student._id}
              className={`border-white/5 transition-colors hover:bg-white/5 ${selectedRows.has(student._id) ? 'border-blue-500/20 bg-blue-500/10' : ''} `}
            >
              <TableCell>
                <div className="flex items-center justify-center">
                  <Checkbox
                    checked={selectedRows.has(student._id)}
                    onCheckedChange={(checked) => handleSelectRow(student._id, checked)}
                    className="border-white/20 data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3 pl-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/30 to-cyan-500/30 font-medium text-white">
                    {getInitials(student.name || 'No Name')}
                  </div>
                  <div>
                    <p className="font-medium text-white">
                      {changeName(student.name || 'No Name')}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-center text-slate-300">
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-white">
                  {student.code}
                </span>
              </TableCell>
              <TableCell className="text-slate-400">
                {changeName(student.course_id?.name)|| 'No Name'}
              </TableCell>
              <TableCell className="text-slate-400">
                      {`${changeName(student.township_id?.name)}${
                      student.township_id?.branch ? ` (${student.township_id?.branch})` : "-"
                    }`}
              </TableCell>
              <TableCell>
                <div className="flex items-center justify-center gap-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="cursor-default">
                          {student.status === 'complete' ? (
                            <CheckCircle className="h-5 w-5 text-green-400" />
                          ) : student.status === 'incomplete' ? (
                            <XCircle className="h-5 w-5 text-yellow-400" />
                          ) : (
                            <Clock className="h-5 w-5 text-blue-400" />
                          )}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="border-white/10 bg-slate-800 text-white">
                        <p>
                          {student.status === 'complete'
                            ? 'ပြီးပြီ'
                            : student.status === 'incomplete'
                              ? 'မပြီးသေး'
                              : 'စောင့်ဆိုင်း'}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </TableCell>
              <TableCell className="text-slate-400">
                {student.createdAt || student.created_at
                  ? format(new Date(student.createdAt || student.created_at), 'MMM d, yyyy')
                  : '-'}
              </TableCell>
              <TableCell className="text-slate-400">
                {student.updatedAt || student.updated_at
                  ? format(new Date(student.updatedAt || student.updated_at), 'MMM d, yyyy')
                  : '-'}
              </TableCell>
              <TableCell className="text-right">
                <TooltipProvider>
                  <div className="justify-left flex items-center gap-1">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onView(student)}
                          className="h-8 w-8 text-blue-400 hover:bg-blue-500/10 hover:text-blue-300"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="border-white/10 bg-slate-800 text-white">
                        <p>ကြည့်ရန်</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onEdit(student)}
                          className="h-8 w-8 text-amber-400 hover:bg-amber-500/10 hover:text-amber-300"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="border-white/10 bg-slate-800 text-white">
                        <p>ပြင်ဆင်ရန်</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onPrint(student)}
                          className="h-8 w-8 text-purple-400 hover:bg-purple-500/10 hover:text-purple-300"
                        >
                          <Printer className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="border-white/10 bg-slate-800 text-white">
                        <p>PDF ထုတ်ရန်</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onDelete(student)}
                          className="h-8 w-8 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="border-white/10 bg-slate-800 text-white">
                        <p>ဖျက်ရန်</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TooltipProvider>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
