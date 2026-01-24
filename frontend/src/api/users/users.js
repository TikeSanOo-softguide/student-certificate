import api from "../../api/axios/axios";

/**
 * LOGIN
 * POST /login
 */
export function loginApi(data) {
    return api.post("/login", data);
}

/**
 * GET ALL USERS
 * GET /users
 */
export function getAllUsersApi() {
    return api.get("/users");
}

/**
 * GET USER BY ID
 * GET /users/:id
 */
export function getUserByIdApi(id) {
    return api.get(`/users/${id}`);
}

/**
 * CREATE USER
 * POST /users/create
 */
export function createUserApi(data) {
    return api.post("/users/create", data);
}

/**
 * UPDATE USER
 * PUT /users/:id
 */
export function updateUserApi(id, data) {
    return api.put(`/users/${id}`, data);
}

/**
 * DELETE USER
 * DELETE /users/:id
 */
export function deleteUserApi(id) {
    return api.delete(`/users/${id}`);
}
