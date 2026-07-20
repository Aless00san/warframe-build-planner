export interface User {
  id: string;
  email: string;
  username: string;
  role: 'USER' | 'ADMIN';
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

export type BuildVisibility = 'PRIVATE' | 'UNLISTED' | 'PUBLIC';
export type BuildType = 'WARFRAME' | 'PRIMARY' | 'SECONDARY' | 'MELEE';

export interface ModSlot {
  uniqueName: string;
  name: string;
  rank?: number;
}

export interface BuildComponents {
  mods: ModSlot[];
  arcanes: string[];
  formaCount: number;
  polarities: string[];
  helminth?: string;
  riven?: Record<string, unknown>;
}

export interface Build {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  visibility: BuildVisibility;
  type: BuildType;
  itemId: string;
  components: BuildComponents;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBuildPayload {
  name: string;
  description?: string;
  visibility: Build['visibility'];
  type: Build['type'];
  itemId: string;
  components: BuildComponents;
}

export type UpdateBuildPayload = Partial<CreateBuildPayload>;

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
