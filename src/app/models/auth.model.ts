export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponseData {
  token: string;
  type: string;
  id: string;
  username: string;
  email: string;
  roles: string[];
}
