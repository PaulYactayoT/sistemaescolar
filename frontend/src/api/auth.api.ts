import apiClient from './axios.config';
import { AuthResponse, LoginRequest } from '../types/User';

export const authAPI = {
    login: async (credentials: LoginRequest): Promise<AuthResponse> => {
        const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
        return response.data;
    },
};
