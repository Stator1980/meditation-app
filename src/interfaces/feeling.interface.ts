export interface Stat {
  id: number;
  created_at: Date;
  updated_at: Date;
  user_id: number;
  date: Date;
  duration_min: number;
  feeling_calm: number;
  feeling_relax: number;
  feeling_focus: number;
  feeling_anxiety: number;
}

export interface Data {
  stat: Stat;
}

export interface FeelingResponse {
  data: Data;
  message: string;
  status: string;
}
