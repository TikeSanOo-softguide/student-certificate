import React from 'react';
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
import { Eye, Edit2, Trash2, Printer, Users, Clock, Star, BookOpen, MapPin, Calendar,GraduationCap,Settings } from 'lucide-react';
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
export default function CourseTable({ courses, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-white/[0.03] transition-colors h-14">
            <TableHead className="text-slate-300 font-bold">
              <div className="flex items-center gap-2 pl-8">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>သင်တန်းများ</span>
              </div>
            </TableHead>
            
            <TableHead 
              className="
               text-slate-300 font-bold"
            >
              <div className="flex items-center justify-center gap-2">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                <span>ကျောင်းသားများ</span>
              </div>
            </TableHead>
            
            <TableHead 
              className="
            text-slate-300 font-bold0"
            >
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>မြို့နယ်များ</span>
              </div>
            </TableHead>
            
            <TableHead 
              className="
              text-slate-300 font-bold"
            >
              <div className="flex items-center justify-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>အဆင့်သတ်မှတ်ချက်</span>
              </div>
            </TableHead>
            
            <TableHead 
              className="text-slate-300 font-bold">
              <div className="flex items-center justify-center gap-2">
                <Settings className="w-4 h-4 text-slate-400" />
                <span>လုပ်ဆောင်ချက်များ</span>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        
        <TableBody>
          {courses.map((course) => (
            <TableRow 
              key={course._id}
              className="border-white/5 hover:bg-white/5 transition-colors
              "
            >
              {/* Course Column */}
              <TableCell className="align-middle pl-8">
                  <div className="flex items-center gap-3 bg-red">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/30 to-cyan-500/30 border border-white/10 flex items-center justify-center">
                      <span className="text-white font-medium">
                        {getInitials(course.name || "No Name")}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{changeName(course.name || "No Name")}</p>
                    </div>
                  </div>
                </TableCell>

              {/* Students Column */}
              <TableCell className="text-center align-middle">
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-cyan-400" />
                    <span className="text-slate-400 font-medium">{course.studentCount}</span>
                  </div>
                </div>
              </TableCell>

              {/* Branch Column */}
              <TableCell className="text-center align-middle">
                <div className="flex flex-col items-center">
                  {/* <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-cyan-300/20 text-cyan-100 border text-cyan-100\20 text-sm font-medium"> */}
                    {/* <MapPin className="w-3.5 text-cyan-100" /> */}
                    <span className='text-slate-400 font-medium'>{course.user?.username || 'Main Branch'}</span>
      
                  {/* </span> */}
                </div>
              </TableCell>

              {/* Rating Column */}
              <TableCell className="text-center align-middle">
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-medium">3.14%</span>
                    
                  </div>
                  {/* <div className="flex items-center gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        className={`w-3 h-3 ${i < Math.floor(course.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
                      />
                    ))}
                  </div> */}
                </div>
              </TableCell>

              {/* Actions Column */}
              <TableCell className="align-middle">
                <TooltipProvider>
                  <div className="flex justify-center items-center gap-2">
                    {/* View Button */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          className="h-9 w-9 text-sky-400 hover:text-sky-300 hover:bg-blue-500/10"
                        >
                          <Eye className="w-4.5 h-4.5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-800 border-white/10">
                        <p className="text-white">ကြည့်ရန်</p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Edit Button */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => onEdit(course)}
                          className="h-9 w-9 text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
                        >
                          <Edit2 className="w-4.5 h-4.5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-800 border-white/10">
                        <p className="text-white">ပြင်ဆင်ရန်</p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Delete Button */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => onDelete(course)}
                          className="h-9 w-9 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-800 border-white/10">
                        <p className="text-white">ဖျက်ရန်</p>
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