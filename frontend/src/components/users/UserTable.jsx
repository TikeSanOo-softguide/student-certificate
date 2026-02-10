import React from 'react';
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
import { Eye, Edit2, Trash2, Shield, Mail, Calendar, User, Settings } from 'lucide-react';

export default function UserTable({ users, onView, onEdit, onDelete }) {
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
  const userInfo = JSON.parse(localStorage.getItem('loginUser'));
  const loginUserId = userInfo?.id;
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="h-14 border-white/10 transition-colors hover:bg-white/[0.03]">
            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center gap-2 pl-8">
                <User className="h-4 w-4 text-cyan-400" />
                <span>အသုံးပြုသူများ</span>
              </div>
            </TableHead>

            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4 text-red-400" />
                <span>အီးမေး</span>
              </div>
            </TableHead>

            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center justify-center gap-2">
                <Shield className="h-4 w-4 text-indigo-400" />
                <span>လုပ်ပိုင်ခွင့်</span>
              </div>
            </TableHead>

            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center justify-center gap-2">
                <Calendar className="h-4 w-4 text-amber-400" />
                <span>စာရင်းသွင်းသည့်နေ့</span>
              </div>
            </TableHead>

            <TableHead className="font-bold text-slate-300">
              <div className="flex items-center justify-center gap-2">
                <Settings className="h-4 w-4 text-slate-400" />
                <span>လုပ်ဆောင်ချက်များ</span>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user._id} className="border-white/5 transition-colors hover:bg-white/5">
              {/* User Column - left aligned */}
              <TableCell className="pl-8 align-middle">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/30 to-cyan-500/30">
                    <span className="font-medium text-white">
                      {getInitials(user.username || 'No Name')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-white">
                      {changeName(user.username || 'No Name')}
                    </p>
                  </div>
                </div>
              </TableCell>

              {/* Email Column */}
              <TableCell className="text-center align-middle">
                <div className="flex flex-col items-center">
                  <span className="font-medium text-slate-400">{user.email}</span>
                </div>
              </TableCell>

              {/* Role Column */}
              <TableCell className="text-center align-middle">
                {/* Option 7: Deep Green */}
                <span className="bg-white-600/25 inline-flex items-center gap-2 rounded-full border border-green-500/40 px-3 py-1.5 text-sm font-medium text-green-50">
                  <Shield className="h-3.5 w-3.5 text-indigo-400" />
                  <span className="text-slate-400">{user.role || 'Admin'}</span>
                </span>
              </TableCell>

              {/* Joined Column */}
              <TableCell className="text-center align-middle">
                <div className="flex flex-col items-center">
                  <span className="text-slate-400">
                    {user.createdAt || user.created_at
                      ? format(new Date(user.createdAt || user.created_at), 'MMM d, yyyy')
                      : '-'}
                  </span>
                </div>
              </TableCell>

              {/* Actions Column */}
              <TableCell className="align-middle">
                <TooltipProvider>
                  <div className="flex items-center justify-center gap-2">
                    {/* View Button */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onView(user)}
                          className="h-9 w-9 text-sky-400 hover:bg-blue-500/10 hover:text-sky-300"
                        >
                          <Eye className="w-4.5 h-4.5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="border-white/10 bg-slate-800">
                        <p className="text-white">ကြည့်ရန်</p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Edit Button */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={user._id === loginUserId}
                          onClick={() => onEdit(user)}
                          className="h-9 w-9 text-amber-400 hover:bg-amber-500/10 hover:text-amber-300"
                        >
                          <Edit2 className="w-4.5 h-4.5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="border-white/10 bg-slate-800">
                        <p className="text-white">ပြင်ရန်</p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Delete Button */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={user._id === loginUserId}
                          onClick={() => onDelete(user)}
                          className="h-9 w-9 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="border-white/10 bg-slate-800">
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
