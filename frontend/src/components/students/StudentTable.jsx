import React, { useState } from 'react';
import { format } from 'date-fns';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Checkbox } from "@/components/ui/checkbox";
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
  Settings 
} from 'lucide-react';

const getInitials = (text) => {
  return (text.match(/\b\w/g) || [])
    .map(letter => letter.toUpperCase())
    .join('');
};
const changeName = (text) => {
  return text
    .toLowerCase()
    .split(' ')
    .filter(word => word)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};
// const statusStyles = {
//   complete: 'bg-green-500/20 text-green-400 border-green-500/30',
//   incomplete: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
// }

export default function StudentTable({ students, onEdit, onDelete }) {
  const [selectedRows, setSelectedRows] = useState(new Set());

  const handleSelectAll = (checked) => {
    if (checked) {
      const allIds = new Set(students.map(student => student._id));
      setSelectedRows(allIds);
    } else {
      setSelectedRows(new Set());
    }
  };

  const handleSelectRow = (id, checked) => {
    const newSelected = new Set(selectedRows);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedRows(newSelected);
  };

  const isAllSelected = students.length > 0 && selectedRows.size === students.length;
  const isIndeterminate = selectedRows.size > 0 && selectedRows.size < students.length;

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-white/[0.03] transition-colors h-14">
            <TableHead className="text-slate-300 font-bold w-12">
              <div className="flex items-center justify-center">
                <Checkbox 
                  checked={isAllSelected}
                  onCheckedChange={handleSelectAll}
                  className={`
                    border-white/20 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500
                    ${isIndeterminate ? 'bg-blue-500/50 border-blue-500' : ''}
                  `}
                />
              </div>
            </TableHead>
            <TableHead className="text-slate-300 font-bold">
              <div className="flex items-center gap-2 pl-6">
                <GraduationCap className="w-4 h-4 text-blue-400" />
                <span>ကျောင်းသားအမည်</span>
              </div>
            </TableHead>
            <TableHead className="text-slate-300 font-bold">
              <div className="flex items-center justify-center gap-2">
                <FileDigit className="w-4 h-4 text-cyan-400" />
                <span>ကျောင်းသားနံပါတ်</span>
              </div>
            </TableHead>
            <TableHead className="text-slate-300 font-bold">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>သင်တန်း</span>
              </div>
            </TableHead>
            <TableHead className="text-slate-300 font-bold">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>မြို့နယ်အမည်</span>
              </div>
            </TableHead>
            <TableHead className="text-slate-300 font-bold">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                <span>ပြီးစီးမှု</span>
              </div>
            </TableHead>
            <TableHead className="text-slate-300 font-bold">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-rose-400" />
                <span>တတ်ရောက်သင့်နေ့</span>
              </div>
            </TableHead>
            <TableHead className="text-slate-300 font-bold">
              <div className="flex items-center gap-2">
                <CalendarPlus className="w-4 h-4 text-indigo-400" />
                <span>စာရင်းသွင်းသည့်နေ့</span>
              </div>
            </TableHead>
            <TableHead className="text-slate-300 font-bold">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-slate-400" />
                <span>လုပ်ဆောင်ချက်များ</span>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow 
              key={student._id}
              className={`
                border-white/5 transition-colors
                hover:bg-white/5
                ${selectedRows.has(student._id) ? 'bg-blue-500/10 border-blue-500/20' : ''}
              `}
            >
              <TableCell>
                <div className="flex items-center justify-center">
                  <Checkbox 
                    checked={selectedRows.has(student._id)}
                    onCheckedChange={(checked) => handleSelectRow(student._id, checked)}
                    className="border-white/20 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3 pl-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/30 to-cyan-500/30 border border-white/10 flex items-center justify-center text-white font-medium">
                    {getInitials(student.name || "No Name")}
                  </div>
                  <div>
                    <p className="text-white font-medium">{changeName(student.name || "No Name")}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-slate-300 text-center">
                <span className="px-3 py-1 rounded-full text-xs font-bold border border-white/10 text-white">
                 {student.code}
                </span>
              </TableCell>
              <TableCell className="text-slate-400">{student.course_id?.name || "No Name"}</TableCell>
              <TableCell className="text-slate-400">{student.user_id?.username || "No Name"}</TableCell>
              <TableCell>
                <div className="flex items-center justify-center gap-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="cursor-default">
                          {student.status === 'complete' ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : student.status === 'incomplete' ? (
                            <XCircle className="w-5 h-5 text-yellow-400" />
                          ) : (
                            <Clock className="w-5 h-5 text-blue-400" />
                          )}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-800 border-white/10 text-white">
                        <p>
                          {student.status === 'complete' ? 'ပြီးပြီ' : 
                          student.status === 'incomplete' ? 'မပြီးသေး' : 
                          'စောင့်ဆိုင်း'}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </TableCell>
              {/* <TableCell>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusStyles[student.status] || statusStyles.complete}`}>
                  {student.status}
                </span>
              </TableCell> */}
              <TableCell className="text-slate-400">
                {student.createdAt || student.created_at
                  ? format(new Date(student.createdAt || student.created_at), 'MMM d, yyyy')
                  : '-'
                }
              </TableCell>
              <TableCell className="text-slate-400">
                {student.updatedAt || student.updated_at
                  ? format(new Date(student.updatedAt || student.updated_at), 'MMM d, yyyy')
                  : '-'
                }
              </TableCell>
              <TableCell className="text-right">
                <TooltipProvider>
                  <div className="flex items-center justify-left gap-1">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          className="h-8 w-8 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-800 border-white/10 text-white">
                        <p>ကြည့်ရန်</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => onEdit(student)}
                          className="h-8 w-8 text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-800 border-white/10 text-white">
                        <p>ပြင်ဆင်ရန်</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          className="h-8 w-8 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                        >
                          <Printer className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-800 border-white/10 text-white">
                        <p>PDF ထုတ်ရန်</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => onDelete(student)}
                          className="h-8 w-8 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-800 border-white/10 text-white">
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