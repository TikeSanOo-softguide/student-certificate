import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getAllTownshipsApi, deleteTownshipApi } from '@/api/townships/townships';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toastSuccess, toastError } from '@/components/notification/notification';
import { Search, Plus, MapPin, Loader2 } from 'lucide-react';
import TownshipTable from '@/components/townships/TownshipTable';
import TownshipForm from '@/components/townships/TownshipForm';
import TownshipViewForm from '@/components/townships/TownshipViewForm';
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

export default function Townships() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [viewTownship, setViewTownship] = useState(null);
  const [editTownship, setEditTownship] = useState(null);
  const [deleteTownship, setDeleteTownship] = useState(null);
  const townshipsPerPage = 10;

  const queryClient = useQueryClient();

  const { data: townships = [], isLoading } = useQuery({
    queryKey: ['townships'],
    queryFn: async () => {
      const res = await getAllTownshipsApi();
      return res.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (townshipId) => deleteTownshipApi(townshipId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['townships'] });
      setDeleteTownship(null);
      toastSuccess(
        'မြို့နယ် ပယ်ဖျက်ခြင်း',
        'မြို့နယ်ရဲ့ အချက်အလက်များကို အောင်းမြင်စွာ ပယ်ဖျက်ပြီးပါပြီး။'
      );
    },
    onError: (error) => {
      toastError(
        'မြို့နယ် ပယ်ဖျက်ခြင်း',
        error?.response?.data?.message || 'မြို့နယ်ရဲ့ အချက်အလက်များကို  ပယ်ဖျက်ခြင်းမအောင်မြင်ပါ။'
      );
    },
  });
  const textColor = '#FF9B00';

  const filteredTownships = useMemo(() => {
    return townships?.filter((town) => {
      const matchesSearch =
        town.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        town.branch?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [townships, searchQuery]); //roleFilter

  const paginatedTownships = useMemo(() => {
    const startIndex = (currentPage - 1) * townshipsPerPage;
    const endIndex = startIndex + townshipsPerPage;
    return filteredTownships.slice(startIndex, endIndex);
  }, [filteredTownships, currentPage, townshipsPerPage]);

  const totalPages = Math.ceil(filteredTownships.length / townshipsPerPage);

  const handleView = (township) => {
    setViewTownship(township);
  };

  const handleEdit = (township) => {
    setEditTownship(township);
    setShowForm(true);
  };

  const handleDelete = (township) => {
    setDeleteTownship(township);
  };

  const handleAddNew = () => {
    setEditTownship(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditTownship(null);
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex items-center justify-between">
        {/* Left side - h1 */}
        <span className="flex items-center gap-3">
          <MapPin className="h-5 w-5 flex-shrink-0" style={{ color: textColor }} />
          <h1 className="text-[1.2rem] font-bold tracking-tight" style={{ color: textColor }}>
            သင်တန်းတည်ရှိရာ မြို့နယ်များ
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
        ) : filteredTownships.length > 0 ? (
          <>
            <TownshipTable
              townships={paginatedTownships}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <div className="text-sm text-slate-300">
                  မြို့နယ် {filteredTownships.length} ဦးအနက်{' '}
                  {(currentPage - 1) * townshipsPerPage + 1} မှ{' '}
                  {Math.min(currentPage * townshipsPerPage, filteredTownships.length)} အထိ ပြသထားသည်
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
            <MapPin className="mx-auto mb-4 h-16 w-16 text-slate-600" />
            <h3 className="mb-2 text-xl font-semibold text-white">မြို့နယ်များ မရှိပါ</h3>
            <p className="mb-6 text-slate-400">
              {searchQuery || filteredTownships
                ? 'တခြားမြို့နယ်စာရင်း ရှာဖွေမှု့ကို စတင်ပါ'
                : 'မြို့နယ်စာရင်: သွင်းမယ်'}
            </p>
            {!searchQuery && filteredTownships.length === 0&& (
              <Button
                onClick={() => setShowForm(true)}
                className="border-0 bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600"
              >
                <Plus className="mr-2 h-4 w-4" />
                မြို့နယ် အသစ်သွင်းမယ်
              </Button>
            )}
          </div>
        )}
      </Card>

      {/* Modals */}
      {showForm && <TownshipForm township={editTownship} onClose={handleCloseForm} />}

      {viewTownship && (
        <TownshipViewForm township={viewTownship} onClose={() => setViewTownship(null)} />
      )}
      <AlertDialog open={!!deleteTownship} onOpenChange={() => setDeleteTownship(null)}>
        <AlertDialogContent className="rounded-2xl border border-emerald-400/30 bg-emerald-950/30 text-white shadow-lg backdrop-blur-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-semibold text-white">
              မြို့နယ်ဖျက်မည်
            </AlertDialogTitle>
            <AlertDialogDescription className="mt-2 text-emerald-200">
              သင် {deleteTownship?.name} ကိုဖျက်မည်မှာ သေချာပါသလား?
              ဒီလုပ်ဆောင်ချက်ကို ပြန်လည်မရနိုင်ပါ။
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4 flex justify-end gap-2">
            <AlertDialogCancel className="rounded-lg border border-emerald-400/20 bg-emerald-900/20 px-4 py-2 text-white transition-all hover:bg-emerald-800/30">
              ပယ်ဖျက်မည်
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteMutation.mutate(deleteTownship._id)}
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
