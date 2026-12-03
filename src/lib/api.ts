import { getClerkInstance } from '@clerk/expo';
import axios from 'axios';

export type UrineLog = {
  occurredAt: string;
  bloodVisible: boolean | null;
  notes: string | null;
};

const daylineApi = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10000,
});

// Runs before every request
daylineApi.interceptors.request.use(async (config) => {
  if (!config.baseURL) throw new Error('The API is not connected yet.');

  const token = await getClerkInstance()?.session?.getToken();
  if (!token) throw new Error('Please sign in again.');

  config.headers.set('Authorization', `Bearer ${token}`);
  return config;
});

export const getUrineLogs = async (): Promise<UrineLog[]> => {
  const response = await daylineApi.get<UrineLog[]>('/api/Urine');
  return response.data;
};
