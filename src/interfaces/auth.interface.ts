export interface User {
  email: string;
  id: number;
  username: string;
}

export interface Data {
  token: string;
  user: User;
}

export interface LoginResponse {
  data: Data;
  message: string;
  status: string;
}
