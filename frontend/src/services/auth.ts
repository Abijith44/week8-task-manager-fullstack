import api from './api';
import { LoginRequest, AuthResponse } from '../types/task';

export const authService = {
    async login(credentials: LoginRequest): Promise<AuthResponse> {
        const response = await api.post('/auth/login', credentials);
        return response.data; //
    },
    logout() {
        localStorage.removeItem('accessToken');
        window.location.href = '/login';
    }
};