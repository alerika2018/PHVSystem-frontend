export interface User {
  id_user: number;
  cuser: string;
  cnameuser: string;
  cprofile: string;
  id_profile: number;
  id_masteruser: number;
  id_system: number;
  systemTitle: string;
  id_artist?: number;
  mail?: string;
  bViewEveryoneInfo: boolean;
  bActive: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  isLoading: boolean;
}

export interface LoginResponse {
  success: boolean;
  user?: User;
  token?: string;
  message?: string;
}
