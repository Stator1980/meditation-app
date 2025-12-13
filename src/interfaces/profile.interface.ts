export interface Profile {
  id: number;
  username: string;
  email: string;
}

export interface Data {
  profile: Profile;
}

export interface RegisterResponse {
  data: Data;
  message: string;
  status: string;
}
