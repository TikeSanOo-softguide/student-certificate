import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateUserApi, createUserApi } from "@/api/users/users";
import { X, Loader2, UserPlus, UserMinus } from 'lucide-react';
import { toastSuccess, toastError } from "@/components/notification/notification";

export default function UserForm({ onClose, user = null }) {
  const queryClient = useQueryClient();
  const isEditing = !!user;

  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    password: user?.password || '',
  });

    const mutation = useMutation({
    mutationFn: (data) => {
        if (isEditing) {
        // Update existing user
        return updateUserApi(user.id, data); 
        }
        // Invite new user
        return createUserApi({ username: data.username, email: data.email, password: data.password });
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['users'] });
        toastSuccess(isEditing ? "User updated" : "User Created", isEditing 
                ? "User updated successfully." 
                : "New User create successfully.");
        onClose();
    },
    onError: (error) => {
        toastError("Error", error.message || "Failed to delete user.");
    }
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-black/80 backdrop-blur-3xl border border-emerald-400/40 rounded-3xl shadow-2xl overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-teal-500/15 to-cyan-500/20 pointer-events-none" />
        
        {/* Header */}
        <div className="relative flex items-center justify-between p-6 border-b border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">
                {isEditing ? 'Edit User' : 'Invite User'}
              </h2>
              <p className="text-sm text-emerald-300">
                {isEditing ? 'Update user information' : 'Invite a new user to the system'}
              </p>
              </div>
              </div>
              <button
              onClick={onClose}
              className="p-2 rounded-xl text-emerald-400 hover:text-white hover:bg-emerald-500/20 transition-all"
              >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="relative p-8 space-y-6">
          <div className="space-y-2">
            <Label className="text-white/80 font-medium">USERNAME</Label>
            <Input
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              placeholder="John Doe"
              required
              className="bg-white/5 backdrop-blur-xl border-white/20 text-white placeholder-white/40 focus:ring-emerald-500/50 focus:border-emerald-500/50 focus:bg-white/10 transition-all"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-emerald-200 font-medium">EMAIL</Label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="john@example.com"
              required
              disabled={isEditing}
              className="bg-emerald-500/10 border-emerald-500/30 text-white placeholder-emerald-400/50 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all disabled:opacity-60"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-white/80 font-medium">PASSWORD</Label>
            <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-white/5 backdrop-blur-xl border border-white/20 text-white placeholder-white/50 focus:bg-white/10 focus:outline-none transition-all"
                placeholder="Enter your password"
            />
         </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-white/20 bg-white/5 backdrop-blur-xl text-white/80 hover:bg-white/10 hover:text-white transition-all"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="flex-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-600 hover:via-teal-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-emerald-500/30 transition-all"
            >
              {mutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                isEditing ? 'Update User' : 'Invite User'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}