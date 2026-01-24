import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getStudents } from '@/api/students/students';
import { getCoursesApi } from '@/api/courses/courses';
import { 
  Users,
  UserCheck,
  GraduationCap,
  Book,
  ArrowUpRight,
  ArrowDownRight,
  LayoutDashboard
} from 'lucide-react';
import { Card } from "@/components/ui/card";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
  const changeName = (text) => {
  return text
    .toLowerCase()
    .split(' ')
    .filter(word => word)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};
const colors = [
  "#3b82f6", // blue
  "#ef4444", // red
  "#10b981", // green
  "#f59e0b", // amber
  "#8b5cf6", // violet
  "#ec4899", // pink
  "#f97316", // orange
  "#22d3ee", // cyan
  "#eab308", // yellow
  "#6366f1"  // indigo
];

// ==================== StatCard Component ====================
const StatCard = ({ title, value, icon: Icon, trend, trendUp, color }) => (
  <Card className="relative overflow-hidden bg-white/5 backdrop-blur-xl border-white/10 p-6 group hover:bg-white/10 transition-all duration-300">
    <div 
      className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      style={{ background: `linear-gradient(135deg, ${color}10, transparent)` }}
    />
    <div className="relative flex items-start justify-between">
      <div>
        <p className="text-[#e2e8f0] text-sm font-medium mb-2">{title}</p>
        <p className="text-3xl font-bold" style={{ color }}>{value}</p>
        {trend && (
          <div className="flex items-center gap-1 mt-3">
            {trendUp ? (
              <ArrowUpRight className="w-4 h-4 text-[#34d399]" />
            ) : (
              <ArrowDownRight className="w-4 h-4 text-[#f87171]" />
            )}
            <span className={trendUp ? "text-[#34d399] text-sm" : "text-[#f87171] text-sm"}>
              {trend}
            </span>
            <span className="text-[#e2e8f0] text-sm">vs ပြီးခဲ့သောလနှင့် နှိုင်းယှဉ်လျှင်</span>
          </div>
        )}
      </div>
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${color}30, ${color}10)` }}
      >
      {Icon && <Icon className="w-6 h-6" style={{ color }} />}
      </div>
    </div>
  </Card>
);

// ==================== Dashboard Component ====================
export default function Dashboard() {
  const { data: students = [] } = useQuery({
    queryKey: ['students'],
    queryFn: async () => {
      const res = await getStudents();
      return res.data;
    },
  });
    const { data: courses = [] } = useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const res = await getCoursesApi();
      return res.data;
    },
  });

  const textColor = "#FF9B00";

  const completeStudents = students.filter(s => s.status === 'complete').length;
  const imcompleteStudents = students.filter(s => s.status === 'imcomplete').length;
  // const imcompleteStudents = students.filter(s => s.status === 'imcomplete').length;

    // Course distribution data
const courseData = useMemo(() => {
  const courseCounts = {};

  // Count students per course
  students.forEach(student => {
    if (student.course_id?._id) {
      const id = student.course_id._id;
      const name = changeName(student.course_id?.name || "No Name");

      if (!courseCounts[id]) {
        courseCounts[id] = {
          course: name,
          students: 0,
        };
      }

      courseCounts[id].students += 1;
    }
  });

  // Convert to array, sort by student count, take top 10
  return Object.values(courseCounts)
    .sort((a, b) => b.students - a.students)
    .slice(0, 10);
}, [students]);

  // Status distribution data
  const statusData = [
    { name: 'ပြီးစီးမှု', value: completeStudents, color: '#10b981' },
    { name: 'မပြီးစီးမှု', value: imcompleteStudents, color: '#3b82f6' },
  ].filter(item => item.value > 0);
  console.log(statusData)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <span className="flex items-center gap-3">
          <LayoutDashboard className="w-5 h-5 flex-shrink-0" style={{ color: textColor }} />
          <h1 className="text-[1.2rem] font-bold tracking-tight" style={{ color: textColor }}>
            စီမံခန့်ခွဲမှုဇယား
          </h1>
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="တတ်ရောက်ပြီးစီးသော ကျောင်းသားစုစုပေါင်း"
          value={students.length}
          icon={Users}
          trend="+12%"
          trendUp={true}
          color="#facc15"
        />
        <StatCard
          title="လက်မှတ်ထုတ်ပေးပြီးသော ကျောင်းသားများ"
          value={completeStudents}
          icon={UserCheck}
          trend="+5%"
          trendUp={true}
          color="#10b981"
        />
        <StatCard
          title="လက်မှတ်ထုတ်ပြီးသော ကျောင်းသားများ"
          value={imcompleteStudents}
          icon={GraduationCap}
          trend="+18%"
          trendUp={true}
          color="#3b82f6"
        />
        <StatCard
          title="တတ်ရောက်နိုင်သော သင်တန်းစုစုးပေါင်း"
          value={courses?.length || 0}
          icon={Book}
          trend="+2"
          trendUp={true}
          color="#f472b6"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 auto-rows-fr">
        {/* Course Distribution Chart */}
        <Card className="bg-white/5 backdrop-blur-xl border-white/10 p-6">
          <h2 className="text-xl font-semibold text-white mb-6">သင်တန်းအလိုက် ကျောင်းသားများ</h2>
          {courseData.length > 0 ? (
          <ResponsiveContainer width="100%" height={450}>
            <BarChart data={courseData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="course" 
                stroke="#e2e8f0" 
                tick={{ fill: '#e2e8f0', fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={150}
              />
              <YAxis stroke="#e2e8f0" tick={{ fill: '#e2e8f0' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                  border: 'none',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
              />
              <Bar dataKey="students" radius={[8, 8, 0, 0]}>
                {courseData.map((entry, index) => (
                  <Cell key={entry.course} fill={colors[index % colors.length]} stroke="none" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          ) : (
            <div className="h-[300px] flex items-center justify-center text-[#94a3b8]">
              <div className="text-center">
                <Book className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>သင်တန်းဒေတာ မရရှိနိုင်ပါ</p>
              </div>
            </div>
          )}
        </Card>

        {/* Status Distribution Chart */}
        <Card className="bg-white/5 backdrop-blur-xl border-white/10 p-6">
          <h2 className="text-xl font-semibold text-white mb-6">ကျောင်းသား လက်မှတ်ထုတ်ပေးမှု အခြေအနေ</h2>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={450}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={150}
                  innerRadius={60} 
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                />
                <Legend 
                  wrapperStyle={{ color: '#e2e8f0' }}
                  iconType="circle"
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-[#94a3b8]">
              <div className="text-center">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>လက်မှတ်ထုတ်ပေးမှု အခြေအနေမရှိပါ</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
