/**
 * Standard API response from the Sigesit backend.
 */
export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
}

/**
 * Standard API error shape returned by the backend.
 */
export interface ApiErrorResponse {
  data: {
    message: string;
  };
  status: number;
}

/**
 * Login response data structure.
 */
export interface LoginResponseData {
  id: number;
  userId: string;
  fullName: string;
  email: string;
  isEmailVerified: boolean;
  role: string;
  image: string | null;
  token: string;
}

/**
 * Profile data structure.
 */
export interface ProfileData {
  id: number;
  userId: string;
  fullName: string;
  email: string;
  role: string;
  image: string | null;
  phone?: string;
  address?: string;
}

/**
 * Task data structure.
 */
export interface TaskData {
  id: number;
  title?: string;
  status?: string;
  startTime?: string;
  endTime?: string;
  customerId?: number;
  technicianId?: number;
  [key: string]: unknown;
}

/**
 * Attendance data structure.
 */
export interface AttendanceData {
  id: number;
  type: 'in' | 'out';
  latitude: number;
  longitude: number;
  address?: string;
  createdAt: string;
  [key: string]: unknown;
}

/**
 * Machine (Mesin) data structure.
 */
export interface MesinData {
  id: number;
  machineId: string;
  name?: string;
  category?: string;
  [key: string]: unknown;
}

/**
 * Performance data structure.
 */
export interface PerformanceData {
  [key: string]: unknown;
}
