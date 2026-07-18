export interface User {
  id: string;
  email: string;
  username: string;
  role: 'USER' | 'ADMIN';
}

export interface Build {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  visibility: 'PRIVATE' | 'UNLISTED' | 'PUBLIC';
  type: 'WARFRAME' | 'PRIMARY' | 'SECONDARY' | 'MELEE';
  itemId: string;
  components: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface Item {
  uniqueName: string;
  name: string;
  category: string;
  imageUrl?: string;
  data: Record<string, unknown>;
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface ApiError {
  error: {
    code: string;
    message: string;
  };
}
