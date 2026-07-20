import apiClient, { setAccessToken, clearAccessToken } from './client';
import type { User } from '@/types';

export interface AuthResponse {
  user: User;
  accessToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  username: string;
  password: string;
}

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  const response = await apiClient.post<{ data: AuthResponse }>('/auth/login', credentials);
  const { user, accessToken } = response.data.data;
  setAccessToken(accessToken);
  return { user, accessToken };
}

export async function register(credentials: RegisterCredentials): Promise<AuthResponse> {
  const response = await apiClient.post<{ data: AuthResponse }>('/auth/register', credentials);
  const { user, accessToken } = response.data.data;
  setAccessToken(accessToken);
  return { user, accessToken };
}

export async function logout(): Promise<void> {
  await apiClient.post('/auth/logout');
  clearAccessToken();
}

export async function fetchCurrentUser(): Promise<User> {
  const response = await apiClient.get<{ data: User }>('/auth/me');
  return response.data.data;
}

export async function refreshSession(): Promise<AuthResponse> {
  const response = await apiClient.post<{ data: AuthResponse }>('/auth/refresh');
  const { user, accessToken } = response.data.data;
  setAccessToken(accessToken);
  return { user, accessToken };
}
