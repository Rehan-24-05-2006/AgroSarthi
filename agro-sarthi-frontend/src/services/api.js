const API_URL = "http://localhost:8080";

export const apiRequest = async (
    endpoint,
    options = {}
) => {

    const token = localStorage.getItem("token");

    const isFormData = options.body instanceof FormData;

    const headers = {
        ...options.headers
    };

    if (!isFormData) {
        headers["Content-Type"] = "application/json";
    }

    // JWT token
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(
        `${API_URL}${endpoint}`,
        {
            ...options,
            headers
        }
    );

    // Empty response handle
    const contentType = response.headers.get("content-type");

    let data = null;

    if (contentType && contentType.includes("application/json")) {
        data = await response.json();
    } else {
        const text = await response.text();
        data = text ? text : null;
    }

    if (!response.ok) {

        throw new Error(
            data?.message ||
            data?.error ||
            `Request failed with status ${response.status}`
        );

    }

    return data;
};


export const get = (endpoint) => {

    return apiRequest(
        endpoint,
        {
            method: "GET"
        }
    );

};



export const post = (
    endpoint,
    body
) => {

    const isFormData = body instanceof FormData;

    return apiRequest(
        endpoint,
        {
            method: "POST",

            body: isFormData
                ? body
                : JSON.stringify(body)
        }
    );

};

export const put = (
    endpoint,
    body
) => {

    const isFormData = body instanceof FormData;

    return apiRequest(
        endpoint,
        {
            method: "PUT",

            body: isFormData
                ? body
                : JSON.stringify(body)
        }
    );

};


export const remove = (endpoint) => {

    return apiRequest(
        endpoint,
        {
            method: "DELETE"
        }
    );

};