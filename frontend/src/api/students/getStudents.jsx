// const studentsData = [
//   {
//     "id": 1,
//     "Student Code": "John",
//     "Student Name": "Doe",
//     "Course": "john@example.com",
//     "	Branch Name": "active",
//     "enrollment_date": "2023-08-15",
//     "avatar_url": "https://i.pravatar.cc/150?img=1"
//   },
//   {
//     "id": 2,
//     "first_name": "Jane",
//     "last_name": "Smith",
//     "email": "jane@example.com",
//     "status": "graduated",
//     "enrollment_date": "2022-05-20",
//     "avatar_url": "https://i.pravatar.cc/150?img=2"
//   },
//   {
//     "id": 3,
//     "first_name": "Alice",
//     "last_name": "Johnson",
//     "email": "alice@example.com",
//     "status": "active",
//     "enrollment_date": "2023-01-12",
//     "avatar_url": "https://i.pravatar.cc/150?img=3"
//   },
//   {
//     "id": 4,
//     "first_name": "Bob",
//     "last_name": "Brown",
//     "email": "bob@example.com",
//     "status": "inactive",
//     "enrollment_date": "2021-09-10",
//     "avatar_url": "https://i.pravatar.cc/150?img=4"
//   },
//   {
//     "id": 5,
//     "first_name": "Charlie",
//     "last_name": "Davis",
//     "email": "charlie@example.com",
//     "status": "active",
//     "enrollment_date": "2022-11-30",
//     "avatar_url": "https://i.pravatar.cc/150?img=5"
//   },
//   {
//     "id": 6,
//     "first_name": "Emily",
//     "last_name": "Miller",
//     "email": "emily@example.com",
//     "status": "active",
//     "enrollment_date": "2023-03-22",
//     "avatar_url": "https://i.pravatar.cc/150?img=6"
//   },
//   {
//     "id": 7,
//     "first_name": "Frank",
//     "last_name": "Wilson",
//     "email": "frank@example.com",
//     "status": "graduated",
//     "enrollment_date": "2022-06-18",
//     "avatar_url": "https://i.pravatar.cc/150?img=7"
//   },
//   {
//     "id": 8,
//     "first_name": "Grace",
//     "last_name": "Moore",
//     "email": "grace@example.com",
//     "status": "active",
//     "enrollment_date": "2023-02-14",
//     "avatar_url": "https://i.pravatar.cc/150?img=8"
//   },
//   {
//     "id": 9,
//     "first_name": "Henry",
//     "last_name": "Taylor",
//     "email": "henry@example.com",
//     "status": "inactive",
//     "enrollment_date": "2021-12-05",
//     "avatar_url": "https://i.pravatar.cc/150?img=9"
//   },
//   {
//     "id": 10,
//     "first_name": "Isabella",
//     "last_name": "Anderson",
//     "email": "isabella@example.com",
//     "status": "active",
//     "enrollment_date": "2023-04-01",
//     "avatar_url": "https://i.pravatar.cc/150?img=10"
//   },
//   {
//     "id": 11,
//     "first_name": "Jack",
//     "last_name": "Thomas",
//     "email": "jack@example.com",
//     "status": "graduated",
//     "enrollment_date": "2022-09-20",
//     "avatar_url": "https://i.pravatar.cc/150?img=11"
//   },
//   {
//     "id": 12,
//     "first_name": "Karen",
//     "last_name": "Jackson",
//     "email": "karen@example.com",
//     "status": "active",
//     "enrollment_date": "2023-05-05",
//     "avatar_url": "https://i.pravatar.cc/150?img=12"
//   },
//   {
//     "id": 13,
//     "first_name": "Leo",
//     "last_name": "White",
//     "email": "leo@example.com",
//     "status": "active",
//     "enrollment_date": "2023-06-15",
//     "avatar_url": "https://i.pravatar.cc/150?img=13"
//   },
//   {
//     "id": 14,
//     "first_name": "Mia",
//     "last_name": "Harris",
//     "email": "mia@example.com",
//     "status": "graduated",
//     "enrollment_date": "2022-07-30",
//     "avatar_url": "https://i.pravatar.cc/150?img=14"
//   },
//   {
//     "id": 15,
//     "first_name": "Nathan",
//     "last_name": "Martin",
//     "email": "nathan@example.com",
//     "status": "active",
//     "enrollment_date": "2023-08-01",
//     "avatar_url": "https://i.pravatar.cc/150?img=15"
//   }
// ]
// export const fetchStudents = async (sortBy = null) => {
//   return new Promise((resolve) => {
//     let data = [...studentsData];
//     if (sortBy === '-created_date') {
//       data.sort((a, b) => new Date(b.enrollment_date) - new Date(a.enrollment_date));
//     }
//     setTimeout(() => resolve(data), 500);
//   });
// };

const studentsData = [
  {
    id: 1,
    studentCode: '-559',
    studentName: 'Saw Pyae Phyo',
    course: 'Advanced Excel Course',
    branchName: 'Nattalin',
    status: 'complete',
    createdTime: '2025-12-01T08:30:00Z',
    updatedTime: '2026-01-12T08:30:00Z',
  },
  {
    id: 2,
    studentCode: '-560',
    studentName: 'Ei Mon Kyaing',
    course: 'React Basics',
    branchName: 'Pyin Oo Lwin',
    status: 'incomplete',
    createdTime: '2025-12-05T14:45:00Z',
    updatedTime: '2026-01-11T14:45:00Z',
  },
  {
    id: 3,
    studentCode: '-561',
    studentName: 'Aung Kyaw Moe',
    course: 'JavaScript Advanced',
    branchName: 'Mandalay',
    status: 'complete',
    createdTime: '2025-12-10T09:20:00Z',
    updatedTime: '2026-01-10T09:20:00Z',
  },
  {
    id: 4,
    studentCode: '-562',
    studentName: 'Htet Htet Aung',
    course: 'Python for Data Science',
    branchName: 'Yangon',
    status: 'incomplete',
    createdTime: '2025-12-15T16:10:00Z',
    updatedTime: '2026-01-09T16:10:00Z',
  },
  {
    id: 5,
    studentCode: '-563',
    studentName: 'Thura Zaw',
    course: 'Node.js Essentials',
    branchName: 'Nattalin',
    status: 'complete',
    createdTime: '2025-12-20T11:05:00Z',
    updatedTime: '2026-01-08T11:05:00Z',
  },
  {
    id: 6,
    studentCode: '-564',
    studentName: 'Su Mon',
    course: 'Vue.js Fundamentals',
    branchName: 'Pyin Oo Lwin',
    status: 'incomplete',
    createdTime: '2025-12-22T13:30:00Z',
    updatedTime: '2026-01-07T13:30:00Z',
  },
  {
    id: 7,
    studentCode: '-565',
    studentName: 'Min Thu',
    course: 'Advanced Excel Course',
    branchName: 'Mandalay',
    status: 'complete',
    createdTime: '2025-12-25T10:15:00Z',
    updatedTime: '2026-01-06T10:15:00Z',
  },
  {
    id: 8,
    studentCode: '-566',
    studentName: 'Khin Hlaing',
    course: 'React Basics',
    branchName: 'Yangon',
    status: 'complete',
    createdTime: '2025-12-28T09:50:00Z',
    updatedTime: '2026-01-05T09:50:00Z',
  },
  {
    id: 9,
    studentCode: '-567',
    studentName: 'Hla Htet',
    course: 'Python for Data Science',
    branchName: 'Nattalin',
    status: 'incomplete',
    createdTime: '2025-12-30T15:40:00Z',
    updatedTime: '2026-01-04T15:40:00Z',
  },
  {
    id: 10,
    studentCode: '-568',
    studentName: 'Aye Chan',
    course: 'Node.js Essentials',
    branchName: 'Pyin Oo Lwin',
    status: 'complete',
    createdTime: '2026-01-01T12:25:00Z',
    updatedTime: '2026-01-03T12:25:00Z',
  },
  {
    id: 11,
    studentCode: '-569',
    studentName: 'Nandar Hlaing',
    course: 'Vue.js Fundamentals',
    branchName: 'Mandalay',
    status: 'incomplete',
    createdTime: '2026-01-02T14:10:00Z',
    updatedTime: '2026-01-02T14:10:00Z',
  },
  {
    id: 12,
    studentCode: '-570',
    studentName: 'Zaw Win',
    course: 'Advanced Excel Course',
    branchName: 'Yangon',
    status: 'complete',
    createdTime: '2026-01-03T11:00:00Z',
    updatedTime: '2026-01-01T11:00:00Z',
  },
  {
    id: 13,
    studentCode: '-571',
    studentName: 'May Thandar',
    course: 'React Basics',
    branchName: 'Nattalin',
    status: 'incomplete',
    createdTime: '2026-01-04T10:50:00Z',
    updatedTime: '2025-12-31T10:50:00Z',
  },
  {
    id: 14,
    studentCode: '-572',
    studentName: 'Kyaw Kyaw',
    course: 'JavaScript Advanced',
    branchName: 'Mandalay',
    status: 'complete',
    createdTime: '2026-01-05T13:20:00Z',
    updatedTime: '2025-12-30T13:20:00Z',
  },
  {
    id: 15,
    studentCode: '-573',
    studentName: 'Thiri Zaw',
    course: 'Python for Data Science',
    branchName: 'Yangon',
    status: 'incomplete',
    createdTime: '2026-01-06T09:45:00Z',
    updatedTime: '2025-12-29T09:45:00Z',
  },
];
export const fetchStudents = async (sortBy = null) => {
  return new Promise((resolve) => {
    let data = [...studentsData];
    if (sortBy === '-created_date') {
      // Sort by createdTime descending
      data.sort((a, b) => new Date(b.createdTime) - new Date(a.createdTime));
    }
    setTimeout(() => resolve(data), 500);
  });
};
