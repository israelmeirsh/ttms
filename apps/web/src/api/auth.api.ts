import type { PublicUser } from '@ttms/shared';
import { http } from '../lib/http';

interface AuthResponse {
  accessToken: string;
  user: PublicUser;
}

export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const { data } = await http.post<AuthResponse>('/auth/login', { email, password });
    return data;
  },
  register: async (email: string, fullName: string, password: string): Promise<AuthResponse> => {
    const { data } = await http.post<AuthResponse>('/auth/register', { email, fullName, password });
    return data;
  },
};
