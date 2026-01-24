import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAllUsersApi, deleteUserApi } from "@/api/users/users";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toastSuccess, toastError } from "@/components/notification/notification";
// import DataTable from "@/components/common/dataTable"
import { 
  Search, 
  Plus, 
  Users as UsersIcon,
  Loader2,
} from 'lucide-react';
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
} from "@/components/ui/alert-dialog";


export default function Users() {
  const [searchQuery, setSearchQuery] = useState('');
  // const [roleFilter, setRoleFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);
  const usersPerPage = 10;

  const queryClient = useQueryClient();

  const {
    data: users = [],
    isLoading
  } = useQuery({
    queryKey: ["users"],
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
  toastSuccess( "User deleted",
  "The user was successfully deleted."
  );

    },
    onError: (error) => {
  toastError("Error", error.message || "Failed to delete user.");
    },
  });
  const textColor = "#FF9B00";

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch = 
        user.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [users, searchQuery]);//roleFilter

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
  <div className="flex justify-between items-center">
    {/* Left side - h1 */}
    <span className="flex items-center gap-3">
      <UsersIcon className="w-5 h-5 flex-shrink-0" style={{ color: textColor }} />
      <h1 className="text-[1.2rem] font-bold tracking-tight" style={{ color: textColor }}>
        အသုံးပြုသူများစာရင်း
      </h1>
    </span>
    
    {/* Right side - Search and button */}
    <div className="flex gap-3 items-center">
      {/* Input */}
      <div className="relative w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <Input
          placeholder="ရှာဖွေရန်..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-white/5 backdrop-blur-xl border-[#2EE6C5]/20 text-[#FF9B00] placeholder-slate-500 focus:ring-[#2EE6C5]/30 focus:border-[#2EE6C5]/30"
        />
      </div>
      
      {/* + Button */}
      <Button
        size="icon"
        onClick={handleAddNew}
        className="bg-[#FF9B00] hover:bg-[#e68a00] text-white border-0 shadow-lg shadow-[#FF9B00]/20"
      >
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  </div>
  {/* </div> */}
  {/* Table */}
  <Card className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden hover:bg-transparent overflow-hidden">
  {/* <Card className="bg-gradient-to-br from-emerald-900/5 via-teal-800/10 to-green-900/20 backdrop-blur-2xl border border-[#2EE6C5]/20 overflow-hidden"> */}
  {isLoading ? (
  <div className="flex items-center justify-center py-20">
    <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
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
          <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
              <div className="text-sm text-slate-300">
            အသုံးပြုသူ {filteredUsers.length}  ဦးအနက် {((currentPage - 1) * usersPerPage) + 1}  မှ {Math.min(currentPage * usersPerPage, filteredUsers.length)}  အထိ ပြသထားသည်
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
                             {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                               <Button
                                 key={page}
                                 variant={currentPage === page ? "default" : "outline"}
                                 size="sm"
                                 onClick={() => setCurrentPage(page)}
                                 className={currentPage === page 
                                   ? "bg-[#FF9B00] text-white border-0 hover:bg-[#FF9B00]/50 hover:text-white" 
                                   : "bg-white/10 border-white/10 text-slate-300 hover:bg-[#2EE6C5]/20 hover:text-white"
                                 }
                               >
                                 {page}
                               </Button>
                             ))}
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
            <UsersIcon className="w-16 h-16 mx-auto mb-4 text-slate-600" />
            <h3 className="text-xl font-semibold text-white mb-2">အသုံးပြုသူများ မရှိပါ</h3>
          </div>
        )}
      </Card>

      {/* Modals */}
      {showForm && (
        <UserForm
          user={editUser}
          onClose={handleCloseForm}
        />
      )}

      {viewUser && (
        <UserViewForm
          user={viewUser}
          onClose={() => setViewUser(null)}
        />
      )}

      <AlertDialog open={!!deleteUser} onOpenChange={() => setDeleteUser(null)}>
        <AlertDialogContent className="bg-slate-900/95 backdrop-blur-xl border-white/20 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete User</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              Are you sure you want to delete {deleteUser?.username || deleteUser?.email}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-white/20 bg-white/5 text-white hover:bg-white/10">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteMutation.mutate(deleteUser._id)}
              className="bg-rose-500 hover:bg-rose-600 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}