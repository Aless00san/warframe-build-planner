import apiClient from './client';
import type { Build, CreateBuildPayload, UpdateBuildPayload } from '@/types';

export async function listBuilds(): Promise<Build[]> {
  const response = await apiClient.get<{ data: Build[] }>('/builds');
  return response.data.data;
}

export async function listMyBuilds(): Promise<Build[]> {
  const response = await apiClient.get<{ data: Build[] }>('/builds/me');
  return response.data.data;
}

export async function getBuild(id: string): Promise<Build> {
  const response = await apiClient.get<{ data: Build }>(`/builds/${id}`);
  return response.data.data;
}

export async function createBuild(payload: CreateBuildPayload): Promise<Build> {
  const response = await apiClient.post<{ data: Build }>('/builds', payload);
  return response.data.data;
}

export async function updateBuild(id: string, payload: UpdateBuildPayload): Promise<Build> {
  const response = await apiClient.put<{ data: Build }>(`/builds/${id}`, payload);
  return response.data.data;
}

export async function deleteBuild(id: string): Promise<void> {
  await apiClient.delete(`/builds/${id}`);
}
