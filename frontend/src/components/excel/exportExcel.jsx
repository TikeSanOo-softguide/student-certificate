import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { saveAs } from 'file-saver';

export default function UsersTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users for table
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get('/api/users'); // your JSON API
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Export Excel
  const handleExportExcel = async () => {
    try {
      const response = await axios.get('/api/export-users', {
        responseType: 'blob',
      });
      const blob = new Blob([response.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      saveAs(blob, 'users.xlsx');
    } catch (err) {
      console.error('Export error:', err);
    }
  };

  if (loading) return <div className="py-20 text-center text-gray-500">Loading users...</div>;

  return (
    <div className="min-h-screen bg-gray-900 p-6 text-white">
      <h2 className="mb-4 text-2xl font-bold">Users List</h2>

      <button
        onClick={handleExportExcel}
        className="mb-4 rounded bg-green-500 px-5 py-2 text-white shadow hover:bg-green-600"
      >
        Export to Excel
      </button>

      <div className="overflow-x-auto rounded bg-gray-800 shadow">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="sticky top-0 bg-gray-700">
              <th className="border border-gray-600 px-4 py-2">Name</th>
              <th className="border border-gray-600 px-4 py-2">Email</th>
              <th className="border border-gray-600 px-4 py-2">Courses</th>
              <th className="border border-gray-600 px-4 py-2">Created At</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-800' : 'bg-gray-700'}>
                <td className="border border-gray-600 px-4 py-2">{user.name}</td>
                <td className="border border-gray-600 px-4 py-2">{user.email}</td>
                <td className="border border-gray-600 px-4 py-2">{user.courses.join(', ')}</td>
                <td className="border border-gray-600 px-4 py-2">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
