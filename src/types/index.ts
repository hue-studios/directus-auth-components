export interface LoginFormProps {
  title?: string
  description?: string
  showOAuth?: boolean
  redirectTo?: string
}

export interface RegisterFormProps {
  title?: string
  description?: string
  redirectTo?: string
}

export interface PasswordResetRequestFormProps {
  title?: string
  description?: string
}

export interface PasswordResetFormProps {
  token: string
  title?: string
  description?: string
  redirectTo?: string
}

export interface AcceptInviteFormProps {
  token: string
  title?: string
  description?: string
  redirectTo?: string
}

export interface ProfileFormProps {
  title?: string
  description?: string
}

export interface ChangePasswordFormProps {
  title?: string
  description?: string
}

export interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
  role?: string
  avatar?: string
  provider?: 'local' | 'github' | 'google' | string
}

export interface AnimationConfig {
  duration?: number
  ease?: string
  stagger?: number
}