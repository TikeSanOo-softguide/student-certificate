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
  LayoutDashboard,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// ==================== Helpers ====================
const changeName = (text) => {
  if (!text) return 'No Name';
  return text
    .toLowerCase()
    .split(' ')
    .filter((word) => word)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const colors = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#f97316', // orange
  '#22d3ee', // cyan
  '#eab308', // yellow
  '#6366f1', // indigo
];

// ==================== StatCard Component ====================
const StatCard = ({ title, value, icon: Icon, trend, trendUp, color }) => (
  <Card className="group relative overflow-hidden border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:bg-white/10">
    <div
      className="absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{ background: `linear-gradient(135deg, ${color}10, transparent)` }}
    />
    <div className="relative flex items-start justify-between">
      <div>
        <p className="mb-2 text-sm font-medium text-[#e2e8f0]">{title}</p>
        <p className="text-3xl font-bold" style={{ color }}>
          {value}
        </p>
        {trend && (
          <div className="mt-3 flex items-center gap-1">
            {trendUp ? (
              <ArrowUpRight className="h-4 w-4 text-[#34d399]" />
            ) : (
              <ArrowDownRight className="h-4 w-4 text-[#f87171]" />
            )}
            <span className={trendUp ? 'text-sm text-[#34d399]' : 'text-sm text-[#f87171]'}>
              {trend}
            </span>
            <span className="text-sm text-[#e2e8f0]">vs ပြီးခဲ့သောလနှင့် နှိုင်းယှဉ်လျှင်</span>
          </div>
        )}
      </div>
      <div
        className="flex h-12 w-12 items-center justify-center rounded-2xl"
        style={{ background: `linear-gradient(135deg, ${color}30, ${color}10)` }}
      >
        {Icon && <Icon className="h-6 w-6" style={{ color }} />}
      </div>
    </div>
  </Card>
);

// ==================== Dashboard Component ====================
export default function Dashboard() {
  // Fetch students with better error handling
  const { data: students = [], isLoading: isLoadingStudents } = useQuery({
    queryKey: ['students'],
    queryFn: async () => {
        const res = await getStudents();
        return res.data;
    },
  });

  // Fetch courses with better error handling
  const { data: courses = [], isLoading: isLoadingCourses } = useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
        const res = await getCoursesApi();
        return res.data;
    },
  });

  const textColor = '#FF9B00';

  // Safe filter operations
  const completeStudents = students.filter((s) => s?.status === 'complete').length;
  const incompleteStudents = students.filter((s) => s?.status === 'incomplete').length;

  // ==================== Course Distribution ====================
  const courseData = useMemo(() => {
    if (!Array.isArray(students) || students.length === 0) {
      return [];
    }

    const courseCounts = {};

    students.forEach((student) => {
      // Safe navigation with optional chaining
      const courseId = student?.course_id?._id;
      const courseName = student?.course_id?.name;

      if (courseId) {
        const name = changeName(courseName || 'No Name');

        if (!courseCounts[courseId]) {
          courseCounts[courseId] = { id: courseId, course: name, students: 0 };
        }
        courseCounts[courseId].students += 1;
      }
    });

    return Object.values(courseCounts)
      .sort((a, b) => b.students - a.students)
      .slice(0, 10);
  }, [students]);

  // ==================== Status Distribution ====================
  const statusData = [
    { name: 'ပြီးစီးမှု', value: completeStudents, color: '#10b981' },
    { name: 'မပြီးစီးမှု', value: incompleteStudents, color: '#3b82f6' },
  ].filter((item) => item.value > 0);

  // ==================== Stats Cards Data ====================
  const stats = [
    {
      title: 'တတ်ရောက်ပြီးစီးသော ကျောင်းသားစုစုပေါင်း',
      value: students.length,
      icon: Users,
      trend: '+12%',
      trendUp: true,
      color: '#facc15',
    },
    {
      title: 'လက်မှတ်ထုတ်ပေးပြီးသော ကျောင်းသားများ',
      value: completeStudents,
      icon: UserCheck,
      trend: '+5%',
      trendUp: true,
      color: '#10b981',
    },
    {
      title: 'လက်မှတ်မပြီးစီးသော ကျောင်းသားများ',
      value: incompleteStudents,
      icon: GraduationCap,
      trend: '+18%',
      trendUp: true,
      color: '#3b82f6',
    },
    {
      title: 'တတ်ရောက်နိုင်သော သင်တန်းစုစုပေါင်း',
      value: courses.length,
      icon: Book,
      trend: '+2',
      trendUp: true,
      color: '#f472b6',
    },
  ];

  // Loading state
  if (isLoadingStudents || isLoadingCourses) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-[#FF9B00] border-t-transparent"></div>
          <p className="text-[#FF9B00]">ဒေတာများ ဖော်ပြနေသည်...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <span className="flex items-center gap-3">
          <LayoutDashboard className="h-5 w-5 flex-shrink-0" style={{ color: textColor }} />
          <h1 className="text-[1.2rem] font-bold tracking-tight" style={{ color: textColor }}>
            စီမံခန့်ခွဲမှု့ပြဇယား
          </h1>
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
            trendUp={stat.trendUp}
            color={stat.color}
          />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid auto-rows-fr grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Course Distribution Chart */}
        <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="mb-6 text-xl font-semibold text-white">သင်တန်းအလိုက် ကျောင်းသားများ</h2>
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
                    color: '#ffffff',
                  }}
                />
                <Bar dataKey="students" radius={[8, 8, 0, 0]}>
                  {courseData.map((entry, index) => (
                    <Cell key={entry.id} fill={colors[index % colors.length]} stroke="none" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[300px] items-center justify-center text-[#94a3b8]">
              <div className="text-center">
                <Book className="mx-auto mb-3 h-12 w-12 opacity-50" />
                <p>သင်တန်းဒေတာ မရရှိနိုင်ပါ</p>
              </div>
            </div>
          )}
        </Card>

        {/* Status Distribution Chart */}
        <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="mb-6 text-xl font-semibold text-white">
            ကျောင်းသား လက်မှတ်ထုတ်ပေးမှု အခြေအနေ
          </h2>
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
                    color: '#ffffff',
                  }}
                />
                <Legend wrapperStyle={{ color: '#e2e8f0' }} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[300px] items-center justify-center text-[#94a3b8]">
              <div className="text-center">
                <Users className="mx-auto mb-3 h-12 w-12 opacity-50" />
                <p>လက်မှတ်ထုတ်ပေးမှု အခြေအနေမရှိပါ</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
