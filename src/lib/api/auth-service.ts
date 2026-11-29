import type { UserInfo } from '$lib/types/user';
import { apiClient } from './client';
import type { AuthResponse, LoginPayload, RegisterPayload } from './types';

export const authService = {
	login: (payload: LoginPayload): Promise<AuthResponse> => {
		return apiClient.post('/auth/login', payload);
	},
	me: (): Promise<UserInfo> => {
		return apiClient.get('/auth/me');
	},

	logout: (): Promise<AuthResponse> => {
		return apiClient.post('/auth/logout');
	},
	register: (payload: RegisterPayload): Promise<AuthResponse> => {
		return apiClient.post('/auth/register', payload);
	}
};
