import api from "../../api/axios/axios";

/**
 * GET ALL students
 * GET /students
 */

export function getStudents() {
    return api.get("/students");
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
export function createStudent(data) {
    return api.post("/students/create", data);
}

/**
 * UPDATE Students
 * PUT /students/:id
 */
export function updateStudent(id, data) {
    return api.put(`/students/${id}`, data);
}

/**
 * DELETE Students
 * DELETE /students/:id
 */
export function deleteStudent(id) {
    return api.delete(`/students/${id}`);
}
