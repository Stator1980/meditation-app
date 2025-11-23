export interface Meditation {
  id: number;
  created_at: Date;
  updated_at: Date;
  title: string;
  description: string;
  duration_min: number;
}

export interface MeditationList {
  meditations: Meditation[];
}

export interface Data {
  data: MeditationList;
  status: string;
}
