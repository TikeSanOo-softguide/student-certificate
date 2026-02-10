import api from '../../api/axios/axios';

/**
 * GET ALL students
 * GET /students
 */

export function getExportExcel() {
  return api.get('/students-lists/export-excel', {
    responseType: 'blob', // 👈 MUST
  });
}

export function getImportExcel(file) {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/students-lists/import-excel', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}
