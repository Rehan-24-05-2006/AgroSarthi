import { post } from "./api";

export const loginUser = async (email, password) => {

    const data = await post(
        "/auth/login",
        {
            email: email,
            password: password
        }
    );

    console.log("Auth Service Response:", data);

    localStorage.setItem(
        "token",
        data.token
    );

    localStorage.setItem(
        "role",
        data.role
    );

    localStorage.setItem(
        "email",
        data.email
    );

    return data;
};