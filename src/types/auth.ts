export interface LoginData {
  email: string;
  password: string;
}

export interface RegistrationData {
  email: string;
  password: string;
  name: string;
  surname: string;
}

export interface LoginSuccessResponse {
  result: boolean;
}

export interface RegistrationSuccessResponse {
  success: boolean;
}

export interface UserProfileResponse {
  favorites?: string[];
  surname: string;
  name: string;
  email: string;
}
