import api from "./api";

export interface AuthResponseDto {
  userId: number;
  fullName: string;
  email: string;
  role: string;
  token: string;
  refreshToken: string;
  mustChangePassword: boolean;
}

export interface UserDto {
  id: number;
  fullName: string;
  email: string;
  pendingEmail: string | null;
  role: string;
  organizationId: number | null;
  organizationName: string | null;
  isActive: boolean;
  mustChangePassword: boolean;
  hasPassword: boolean;
  createdAt: string;
}

export const login = (email: string, password: string) =>
  api
    .post<AuthResponseDto>("/auth/login", { email, password, client: "coworking" })
    .then((r) => r.data);

export const externalLogin = (provider: "Google", idToken: string) =>
  api.post<AuthResponseDto>("/auth/external", { provider, idToken }).then((r) => r.data);

export const registerExternal = (fullName: string, email: string, password: string) =>
  api
    .post<AuthResponseDto>("/auth/register/external", { fullName, email, password })
    .then((r) => r.data);

export const forgotPassword = (email: string) => api.post("/auth/forgot-password", { email });

export const resetPassword = (token: string, newPassword: string) =>
  api.post("/auth/reset-password", { token, newPassword });

export const confirmEmail = (token: string) =>
  api.post<{ message: string; email: string }>("/auth/confirm-email", { token }).then((r) => r.data);

export const logout =(refreshToken: string) => api.post("/auth/logout", { refreshToken });

export const getMe = () => api.get<UserDto>("/auth/me").then((r) => r.data);
