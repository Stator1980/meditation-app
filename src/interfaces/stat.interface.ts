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

export interface Summary {
  total_anxiety: number;
  total_calm: number;
  total_focus: number;
  total_minutes: number;
  total_relax: number;
}

// export interface Stats {
//   stats: Stat[];
// }

export interface Data {
  stats: Stat[];
  summary: Summary;
}

export interface StatResponse {
  data: Data;
  status: string;
}
