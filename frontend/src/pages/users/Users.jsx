import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getAllUsersApi, deleteUserApi } from '@/api/users/users';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toastSuccess, toastError } from '@/components/notification/notification';
import { Search, Plus, Users as UsersIcon, Loader2 } from 'lucide-react';
import UserTable from '@/components/users/UserTable';
import UserForm from '@/components/users/UserForm';
import UserViewForm from '@/components/users/UserViewForm';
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

export default function Users() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);
  const usersPerPage = 10;

  const queryClient = useQueryClient();

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await getAllUsersApi();
      return res.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (userId) => deleteUserApi(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      setDeleteUser(null);
      toastSuccess(
        'အသုံးပြုသူ ပယ်ဖျက်ခြင်း',
        'အသုံးပြုသူရဲ့ အချက်အလက်များကို အောင်းမြင်စွာ ပယ်ဖျက်ပြီးပါပြီး။'
      );
    },
    onError: (error) => {
      toastError(
        'အသုံးပြုသူ ပယ်ဖျက်ခြင်း',
        error.message || 'အသုံးပြုသူရဲ့ အချက်အလက်များကို  ပယ်ဖျက်ခြင်းမအောင်မြင်ပါ။'
      );
    },
  });
  const textColor = '#FF9B00';

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [users, searchQuery]); //roleFilter

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * usersPerPage;
    const endIndex = startIndex + usersPerPage;
    return filteredUsers.slice(startIndex, endIndex);
  }, [filteredUsers, currentPage, usersPerPage]);

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const handleView = (user) => {
    setViewUser(user);
  };

  const handleEdit = (user) => {
    setEditUser(user);
    setShowForm(true);
  };

  const handleDelete = (user) => {
    setDeleteUser(user);
  };

  const handleAddNew = () => {
    setEditUser(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditUser(null);
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex items-center justify-between">
        {/* Left side - h1 */}
        <span className="flex items-center gap-3">
          <UsersIcon className="h-5 w-5 flex-shrink-0" style={{ color: textColor }} />
          <h1 className="text-[1.2rem] font-bold tracking-tight" style={{ color: textColor }}>
            အသုံးပြုသူများစာရင်း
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
      {/* </div> */}
      {/* Table */}
      <Card className="overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-transparent">
        {/* <Card className="bg-gradient-to-br from-emerald-900/5 via-teal-800/10 to-green-900/20 backdrop-blur-2xl border border-[#2EE6C5]/20 overflow-hidden"> */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-400" />
          </div>
        ) : filteredUsers.length > 0 ? (
          <>
            <UserTable
              users={paginatedUsers}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <div className="text-sm text-slate-300">
                  အသုံးပြုသူ {filteredUsers.length} ဦးအနက် {(currentPage - 1) * usersPerPage + 1} မှ{' '}
                  {Math.min(currentPage * usersPerPage, filteredUsers.length)} အထိ ပြသထားသည်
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
            <UsersIcon className="mx-auto mb-4 h-16 w-16 text-slate-600" />
            <h3 className="mb-2 text-xl font-semibold text-white">အသုံးပြုသူများ မရှိပါ</h3>
            <p className="mb-6 text-slate-400">
              {searchQuery || filteredUsers
                ? 'တခြားအသုံးပြုသူစာရင်း ရှာဖွေမှု့ကို စတင်ပါ'
                : 'အသုံးပြုသူစာရင်း သွင်းမယ်'}
            </p>
            {!searchQuery && !filteredUsers && (
              <Button
                onClick={() => setShowForm(true)}
                className="border-0 bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600"
              >
                <Plus className="mr-2 h-4 w-4" />
                အသုံးပြုသူ အသစ်သွင်းမယ်
              </Button>
            )}
          </div>
        )}
      </Card>

      {/* Modals */}
      {showForm && <UserForm user={editUser} onClose={handleCloseForm} />}

      {viewUser && <UserViewForm user={viewUser} onClose={() => setViewUser(null)} />}
      <AlertDialog open={!!deleteUser} onOpenChange={() => setDeleteUser(null)}>
        <AlertDialogContent className="rounded-2xl border border-emerald-400/30 bg-emerald-950/30 text-white shadow-lg backdrop-blur-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-semibold text-white">
              အသုံးပြုသူဖျက်မည်
            </AlertDialogTitle>
            <AlertDialogDescription className="mt-2 text-emerald-200">
              သင် {deleteUser?.username || deleteUser?.email} ကိုဖျက်မည်မှာ သေချာပါသလား?
              ဒီလုပ်ဆောင်ချက်ကို ပြန်လည်မရနိုင်ပါ။
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4 flex justify-end gap-2">
            <AlertDialogCancel className="rounded-lg border border-emerald-400/20 bg-emerald-900/20 px-4 py-2 text-white transition-all hover:bg-emerald-800/30">
              ပယ်ဖျက်မည်
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteMutation.mutate(deleteUser._id)}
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
