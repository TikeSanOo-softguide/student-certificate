import React from 'react';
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
import { 
  Eye, 
  Edit2, 
  Trash2, 
  Shield, 
  Mail, 
  Calendar, 
  User, 
  Settings,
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
export default function UserTable({ users, onView, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-white/[0.03] transition-colors h-14"
          >
            <TableHead 
              className="
                text-slate-300 font-bold"
            >
              <div className="flex items-center gap-2 pl-8">
                <User className="w-4 h-4 text-cyan-400" />
                <span>အသုံးပြုသူများ</span>
              </div>
            </TableHead>
            
            <TableHead 
              className="
              text-slate-300 font-bold"
            >
              <div className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4 text-red-400" />
                <span>အီးမေး</span>
              </div>
            </TableHead>
            
            <TableHead 
              className="
                text-slate-300 font-bold"
            >
              <div className="flex items-center justify-center gap-2">
                <Shield className="w-4 h-4 text-indigo-400" />
                <span>လုပ်ပိုင်ခွင့်</span>
              </div>
            </TableHead>
            
            <TableHead 
              className="
                text-slate-300 font-bold"
            >
              <div className="flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>စာရင်းသွင်းသည့်နေ့</span>
              </div>
            </TableHead>
            
            <TableHead 
              className="
               text-slate-300 font-bold"
            >
              <div className="flex items-center justify-center gap-2">
                <Settings className="w-4 h-4 text-slate-400" />
                <span>လုပ်ဆောင်ချက်များ</span>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.map((user) => (
            <TableRow 
              key={user._id}
              className="border-white/5 hover:bg-white/5 transition-colors"
            >
              {/* User Column - left aligned */}
              <TableCell className="align-middle pl-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/30 to-cyan-500/30 border border-white/10 flex items-center justify-center">
                    <span className="text-white font-medium">
                      {getInitials(user.username || "No Name")}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{changeName(user.username || "No Name")}</p>
                  </div>
                </div>
              </TableCell>

              {/* Email Column */}
              <TableCell className="text-center align-middle">
                <div className="flex flex-col items-center">
                  <span className="text-slate-400 font-medium">{user.email}</span>
                </div>
              </TableCell>

              {/* Role Column */}
              <TableCell className="text-center align-middle">
                {/* Option 7: Deep Green */}
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white-600/25 text-green-50 border border-green-500/40 text-sm font-medium">
                  <Shield className="w-3.5 h-3.5 text-indigo-400" />
                  <span className='text-slate-400 '>{user.role || 'Admin'}</span>
                </span>
              </TableCell>

              {/* Joined Column */}
              <TableCell className="text-center align-middle">
                <div className="flex flex-col items-center">
                  <span className="text-slate-400 ">
                    {user.createdAt || user.created_at
                      ? format(new Date(user.createdAt || user.created_at), 'MMM d, yyyy')
                      : '-'
                    }
                  </span>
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
                          onClick={() => onView(user)}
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
                          onClick={() => onEdit(user)}
                          className="h-9 w-9 text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
                        >
                          <Edit2 className="w-4.5 h-4.5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-800 border-white/10">
                        <p className="text-white">ပြင်ရန်</p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Delete Button */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => onDelete(user)}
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