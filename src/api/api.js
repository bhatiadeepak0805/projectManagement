import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    getMe: () => api.get('/auth/me'),
    googleLogin: () => {
        window.location.href = `${API_URL}/auth/google`;
    },
};

// Workspace API
export const workspaceAPI = {
    getWorkspaces: () => api.get('/workspaces'),
    getWorkspace: (id) => api.get(`/workspaces/${id}`),
    createWorkspace: (data) => api.post('/workspaces', data),
    updateWorkspace: (id, data) => api.put(`/workspaces/${id}`, data),
    deleteWorkspace: (id) => api.delete(`/workspaces/${id}`),
    addMember: (id, data) => api.post(`/workspaces/${id}/members`, data),
};

// Project API
export const projectAPI = {
    createProject: (data) => api.post('/projects', data),
    updateProject: (id, data) => api.put(`/projects/${id}`, data),
    deleteProject: (id) => api.delete(`/projects/${id}`),
    addProjectMember: (id, data) => api.post(`/projects/${id}/members`, data),
};

// Task API
export const taskAPI = {
    createTask: (data) => api.post('/tasks', data),
    getTask: (id) => api.get(`/tasks/${id}`),
    updateTask: (id, data) => api.put(`/tasks/${id}`, data),
    deleteTask: (id) => api.delete(`/tasks/${id}`),
    addComment: (id, data) => api.post(`/tasks/${id}/comments`, data),
};

export default api;
