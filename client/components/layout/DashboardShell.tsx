import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';



interface DashboardShellProps {
  children: React.ReactNode;
}

export default function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className='bg-background min-h-screen'>
      <div className='flex min-h-screen'>
        <aside className='hidden w-64 fixed left-0 bottom-0 top-0 border-r border-border bg-white lg:block'>
          {/* sidebar */}
          <Sidebar />
        </aside>
        <div className='flex relative left-64 min-w-0 w-[calc(100%-256px)] flex-col bg-sec-bg overflow-hidden'>
          {/* header */}
          <Header />
          <main>
            {children}

          </main>
        </div>
      </div>
    </div>
  );
}


