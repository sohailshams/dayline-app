import {
  NewStoolLog,
  NewUrineLog,
  StoolLog,
  TimelineLog,
  UrineLog,
} from '@/Types/Types';
import { ApiRange } from '@/lib/timeline-filters';
import { getClerkInstance } from '@clerk/expo';
import axios from 'axios';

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

export const getTimelineLogs = async (
  range: ApiRange,
): Promise<TimelineLog[]> => {
  const response = await daylineApi.get<TimelineLog[]>('/api/Timeline', {
    params: range,
  });
  return response.data;
};

export const addUrineLog = async (log: NewUrineLog): Promise<UrineLog> => {
  const response = await daylineApi.post<UrineLog>('/api/UrineLog', log);
  return response.data;
};

export const updateUrineLog = async (
  id: string,
  log: NewUrineLog,
): Promise<UrineLog> => {
  const response = await daylineApi.put<UrineLog>(`/api/UrineLog/${id}`, log);
  return response.data;
};

export const getUrineLog = async (id: string): Promise<UrineLog> => {
  const response = await daylineApi.get<UrineLog>(`/api/UrineLog/${id}`);
  return response.data;
};

export const addStoolLog = async (log: NewStoolLog): Promise<StoolLog> => {
  const response = await daylineApi.post<StoolLog>('/api/StoolLog', log);
  return response.data;
};

export const getStoolLog = async (id: string): Promise<StoolLog> => {
  const response = await daylineApi.get<StoolLog>(`/api/StoolLog/${id}`);
  return response.data;
};

export const updateStoolLog = async (
  id: string,
  log: NewStoolLog,
): Promise<StoolLog> => {
  const response = await daylineApi.put<StoolLog>(`/api/StoolLog/${id}`, log);
  return response.data;
};
