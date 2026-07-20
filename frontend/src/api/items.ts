import apiClient from './client';
import type { Item } from '@/types';

export async function listItems(category?: string, search?: string): Promise<Item[]> {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (search) params.append('search', search);
  const response = await apiClient.get<{ data: Item[] }>(`/items?${params.toString()}`);
  return response.data.data;
}

export async function getItem(uniqueName: string): Promise<Item> {
  const response = await apiClient.get<{ data: Item }>(`/items/${encodeURIComponent(uniqueName)}`);
  return response.data.data;
}
