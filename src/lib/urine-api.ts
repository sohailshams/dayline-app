import { getClerkInstance } from '@clerk/expo';

export type UrineLog = {
  occurredAt: string;
  bloodVisible: boolean | null;
  notes: string | null;
};

export async function getUrineLogs(): Promise<UrineLog[]> {
  const url = process.env.EXPO_PUBLIC_API_URL;
  if (!url) throw new Error('The API is not connected yet.');

  const token = await getClerkInstance()?.session?.getToken();
  if (!token) throw new Error('Please sign in again.');

  const res = await fetch(`${url}/api/Urine`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);

  const data = await res.json();
  if (!Array.isArray(data)) throw new Error('The API did not return a list.');
  return data;
}
