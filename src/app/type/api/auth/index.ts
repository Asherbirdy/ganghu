export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  name: string;
  memberId: string;
  role: string;
  accessToken: string;
}
