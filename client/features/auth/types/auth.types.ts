import { RegisterFormData } from "@/features/auth/schemas/auth.schema";


export type UserRole = | "student" | "recruiter" | "graduate" | "mentor";

interface LoginData {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

export type RegisterPayload = Pick<
  RegisterFormData,
  "firstName" | "lastName" | "email" | "password" | "role"
>;

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    email: string;
    role: RegisterFormData["role"];
  };
}

export interface VerifyEmailResponse {
  success: boolean;
  message: string;
}

export interface ResendVerificationResponse {
  success: boolean;
  message: string;
  retryAfterSeconds?: number;
}

export interface LoginUserResponse extends VerifyEmailResponse {
  data: LoginData;
}

export interface ResendVerificationPayload {
  email: string;
}

export interface ForgotPasswordPayload extends ResendVerificationPayload { }

export interface ForgotPasswordResponse extends VerifyEmailResponse { }

export interface ResetPasswordResponse extends VerifyEmailResponse { }

export interface LogoutResponse extends VerifyEmailResponse { }

export interface ResetPasswordPayload {
  password: string;
}

interface CurrentUser {
  verificationEmailLastSentAt?: string;
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  profileCompleted: boolean;
  isVerified: boolean;
  profilePicture?: string;
}

export interface GetCurrentUserResponse {
  success: boolean;
  message: string;
  data: CurrentUser;
}

/**
 * 
 * app/(dashboard)/
├── layout.tsx
├── dashboard/
│   └── page.tsx
├── student/
│   └── page.tsx
├── graduate/
│   └── page.tsx
├── mentor/
│   └── page.tsx
└── recruiter/
    └── page.tsx
 */