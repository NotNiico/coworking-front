import api from "./api";
import type { AuthResponseDto } from "./authEndpoints";

export const updateProfile = (fullName: string, email: string) =>
  api.put("/users/me", { fullName, email });

export const changePassword = (currentPassword: string, newPassword: string) =>
  api.put<AuthResponseDto>("/users/me/password", { currentPassword, newPassword }).then((r) => r.data);
