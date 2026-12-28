import { Suspense } from 'react';
import MessagesPage from '@/features/messages/components/MessagesPage';


export default function MessageRoute() {
  return (
    <Suspense fallback={<div>Loading messages...</div>}>
      <MessagesPage />
    </Suspense>
  )
}
