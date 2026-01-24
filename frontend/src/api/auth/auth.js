import api from "../../api/axios/axios";

export function loginApi(data) {
    return api.post("/login", data);
}

