export type UrineLog = {
  id: string;
  userId: string;
  occurredAt: string;
  bloodVisible: boolean | null;
  notes: string | null;
  color: string;
  difficulty: string;
  painLevel: string;
};

export type NewUrineLog = Omit<UrineLog, 'id' | 'userId'>;
