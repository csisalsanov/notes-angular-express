export interface CredentialsDto {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  username: string;
}

export interface RefreshResponse {
  token: string;
}
