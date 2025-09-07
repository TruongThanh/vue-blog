export interface ApiOptions extends RequestInit {
    auth?: boolean
}

const BASE_URL = import.meta.env.VITE_API_BASE_URL

async function request<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(options.headers || {})
    }

    if (options.auth) {
        const token = localStorage.getItem('token')
        if (token) headers['Authorization'] = `Bearer ${token}`
    }
    
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers
    })

    if (!response.ok) {
        let message: string | null = null;
        try {
            message = (await response.json()).message;
        } catch {
            message = await response.text();
        }
        throw new Error(message || `HTTP error ${response.status}`);
    }

    return response.json() as Promise<T>
}

export const api = {
    get: <T>(url: string, options?: ApiOptions) =>
        request<T>(url, { ...options, method: 'GET' }),

    post: <T>(url: string, body?: any, options?: ApiOptions) =>
        request<T>(url, {
            ...options,
            method: 'POST',
            ...(body !== undefined ? { body: JSON.stringify(body) } : {})
        }),

    put: <T>(url: string, body?: any, options?: ApiOptions) =>
        request<T>(url, {
            ...options,
            method: 'PUT',
            ...(body !== undefined ? { body: JSON.stringify(body) } : {})
        }),

    patch: <T>(url: string, body?: any, options?: ApiOptions) =>
        request<T>(url, {
            ...options,
            method: 'PATCH',
            ...(body !== undefined ? { body: JSON.stringify(body) } : {})
        }),

    delete: <T>(url: string, options?: ApiOptions) =>
        request<T>(url, {
            ...options,
            method: 'DELETE'
        })
}
