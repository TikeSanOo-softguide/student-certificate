import api from '../../api/axios/axios';

/**
 * GET ALL students
 * GET /students
 */

export function getStudents() {
  return api.get('/students');
}

/**
 * GET Students BY ID
 * GET /students/:id
 */
export function getStudentById(id) {
  return api.get(`/students/${id}`);
}

/**
 * CREATE Students
 * POST /students/create
 */
export function createStudentApi(data) {
  return api.post('/students/create', data);
}

/**
 * UPDATE Students
 * PUT /students/:id
 */
export function updateStudentApi(id, data) {
  return api.put(`/students/${id}`, data);
}

/**
 * DELETE Students
 * DELETE /students/:id
 */
export function deleteStudentApi(ids) {
  return api.delete('/students/delete', { data: { ids } });
}
