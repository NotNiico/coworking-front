import api from "./api";

export const updateProfile = (fullName: string, email: string) =>
  api.put("/users/me", { fullName, email });

export const changePassword = (currentPassword: string, newPassword: string) =>
  api.put("/users/me/password", { currentPassword, newPassword });
