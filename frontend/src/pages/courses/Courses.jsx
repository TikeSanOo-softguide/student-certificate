import React, { useState, useMemo } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCoursesApi } from "@/api/courses/courses";
import { useQuery } from '@tanstack/react-query';
import { 
  Search, 
  Plus, 
  BookOpen
} from 'lucide-react';
import CourseTable from '@/components/cousres/CourseTable';
export default function Courses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 10;
  const textColor = "#FF9B00";
  const {
      data: courses = []
      // isLoading
    } = useQuery({
      queryKey: ["courses"],
      queryFn: async () => {
        const res = await getCoursesApi();
        return res.data;
      },
    });
    const filteredCourses = useMemo(() => {
      return courses.filter((course) => {
        const matchesSearch = 
          course.name?.toLowerCase().includes(searchQuery.toLowerCase());
        
        return matchesSearch;
      });
    }, [searchQuery,courses]);

  const paginatedCourses = useMemo(() => {
    const startIndex = (currentPage - 1) * coursesPerPage;
    const endIndex = startIndex + coursesPerPage;
    return filteredCourses.slice(startIndex, endIndex);
  }, [filteredCourses, currentPage, coursesPerPage]);

  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);

  const handleEdit = () => {
    // Edit functionality
  };

  const handleDelete = () => {
    // Delete functionality
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        {/* Left side - h1 */}
        <span className="flex items-center gap-3">
          <BookOpen className="w-5 h-5 flex-shrink-0" style={{ color: textColor }} />
          <h1 className="text-[1.2rem] font-bold tracking-tight" style={{ color: textColor }}>
            သင်တန်းစာရင်း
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
            // onClick={handleAddNew}
            className="bg-[#FF9B00] hover:bg-[#e68a00] text-white border-0 shadow-lg shadow-[#FF9B00]/20"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Table */}
      <Card className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden hover:bg-transparent overflow-hidden">
        {filteredCourses.length > 0 ? (
          <>
            <CourseTable 
              courses={paginatedCourses}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            {totalPages > 1 && (
                  <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
                      <div className="text-sm text-slate-300">
                    အသုံးပြုသူ {filteredCourses.length}  ဦးအနက် {((currentPage - 1) * coursesPerPage) + 1}  မှ {Math.min(currentPage * coursesPerPage, filteredCourses.length)}  အထိ ပြသထားသည်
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
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-slate-600" />
            <h3 className="text-xl font-semibold text-white mb-2">သင်တန်းစာရင်း မရှိပါ</h3>
            <p className="text-slate-400 mb-6">
              {searchQuery 
                ? 'တခြားသင်တန်း စာရင်းကို ရှာမယ်' 
                : 'သင်တန်:စာရင်း သွင်းမယ်'}
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}