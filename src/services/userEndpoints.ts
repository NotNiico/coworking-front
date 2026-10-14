import api from "./api";
import type { AuthResponseDto } from "./authEndpoints";

export const updateProfile = (fullName: string, email: string, currentPassword?: string) =>
  api
    .put<{ message: string; pendingEmail: string | null }>("/users/me", { fullName, email, currentPassword })
    .then((r) => r.data);

export const cancelEmailChange = () => api.delete("/users/me/pending-email");

export const changePassword = (currentPassword: string, newPassword: string) =>
  api.put<AuthResponseDto>("/users/me/password", { currentPassword, newPassword }).then((r) => r.data);
