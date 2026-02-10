import api from '../axios/axios';

/**
 * GET ALL TownshipS
 * GET /townships
 */
export function getAllTownshipsApi() {
  return api.get('/townships');
}

/**
 * GET Township BY ID
 * GET /townships/:id
 */
export function getTownshipByIdApi(id) {
  return api.get(`/townships/${id}`);
}

/**
 * CREATE Township
 * POST /townships/create
 */
export function createTownshipApi(data) {
  return api.post('/townships/create', data);
}

/**
 * UPDATE Township
 * PUT /townships/:id
 */
export function updateTownshipApi(id, data) {
  return api.put(`/townships/${id}`, data);
}

/**
 * DELETE Township
 * DELETE /townships/:id
 */
export function deleteTownshipApi(id) {
  return api.delete(`/townships/${id}`);
}
