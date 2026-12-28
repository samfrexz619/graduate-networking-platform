import React, { Suspense } from 'react';
import VerifyEmailPending from '@/features/auth/components/VerifyEmailPending';



const VerifyEmailPendingPage: React.FC = () => {
  return (
    <Suspense fallback={<div>loading...</div>}>
      <VerifyEmailPending />
    </Suspense>
  );
}

export default VerifyEmailPendingPage;
