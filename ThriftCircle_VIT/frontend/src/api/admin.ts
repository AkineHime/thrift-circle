import api from './axios';
import type { User, UserRole } from '../types/user';

export const fetchUsers = async (): Promise<User[]> => {
  const { data } = await api.get<User[]>('/api/admin/users');
  return data;
};

export const setUserRole = async (email: string, role: UserRole): Promise<User> => {
  const { data } = await api.patch<User>('/api/admin/users/role', { email, role });
  return data;
};

export const removeListing = async (id: string): Promise<void> => {
  await api.delete(`/api/admin/listings/${id}`);
};
