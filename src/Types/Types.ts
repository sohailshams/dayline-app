// Names match the backend UrineColor enum
export const urineColors = [
  'Normal',
  'Pale Yellow',
  'Yellow',
  'Dark Yellow',
  'Amber',
  'Orange',
  'Brown',
  'Red',
  'Pink',
  'Cloudy',
] as const;

// Names match the backend Severity enum (difficulty and pain level)
export const severities = ['None', 'Mild', 'Moderate', 'Severe'] as const;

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

// Names match the backend BristolStoolType enum (sent as strings)
export const bristolStoolTypes = [
  { value: 'SeparateHardLumps', label: 'Type 1: Separate hard lumps' },
  { value: 'LumpySausage', label: 'Type 2: Lumpy sausage' },
  { value: 'CrackedSausage', label: 'Type 3: Sausage with cracks' },
  { value: 'SmoothSausage', label: 'Type 4: Smooth, soft sausage' },
  { value: 'SoftBlobs', label: 'Type 5: Soft blobs' },
  { value: 'MushyPieces', label: 'Type 6: Mushy pieces' },
  { value: 'Watery', label: 'Type 7: Watery' },
] as const;

export type BristolStoolType = (typeof bristolStoolTypes)[number]['value'];

export type StoolLog = {
  id: string;
  userId: string;
  occurredAt: string;
  bristolStoolChartType: BristolStoolType;
  difficulty: string;
  painLevel: string;
  bloodVisible: boolean | null;
  notes: string | null;
};

export type NewStoolLog = Omit<StoolLog, 'id' | 'userId'>;

// One urine or stool log in the home page timeline
export type TimelineLog = {
  type: 'urine' | 'stool';
  id: string;
  occurredAt: string;
  difficulty: string;
  painLevel: string;
  bloodVisible: boolean | null;
  notes: string | null;
  // Urine logs only; null for stool
  color: string | null;
  // Stool logs only; null for urine
  bristolStoolChartType: BristolStoolType | null;
};
