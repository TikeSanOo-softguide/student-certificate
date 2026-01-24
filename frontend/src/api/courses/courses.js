import api from "../../api/axios/axios";

/**
 * GET /api/courses
 */
export function getCoursesApi() {
    return api.get("/courses");
}

/**
 * GET /api/courses/:id
 */
export function getCourseByIdApi(id) {
    return api.get(`/courses/${id}`);
}

/**
 * POST /api/courses/create
 */
export function createCourseApi(data) {
    return api.post("/courses/create", data);
}

/**
 * PUT /api/courses/:id
 */
export function updateCourseApi(id, data) {
    return api.put(`/courses/${id}`, data);
}

/**
 * DELETE /api/courses/:id
 */
export function deleteCourseApi(id) {
    return api.delete(`/courses/${id}`);
}
