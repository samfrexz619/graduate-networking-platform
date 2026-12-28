import React, { Suspense } from 'react'
import LoginForm from '@/features/auth/components/LoginForm'

const LoginPage: React.FC = () => {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}

export default LoginPage