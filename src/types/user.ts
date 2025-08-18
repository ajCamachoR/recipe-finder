export interface IUser {
  name: string;
  email: string;
  password: string;
  resetToken?: string;
  resetTokenExpiry?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// For returning user data without password
export type SafeUser = Omit<
  IUser,
  "password" | "resetToken" | "resetTokenExpiry"
>;

// For register requests
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

// For login requests
export interface LoginRequest {
  email: string;
  password: string;
}

// For forgot password
export interface ForgotPasswordRequest {
  email: string;
}

// For reset password
export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}
