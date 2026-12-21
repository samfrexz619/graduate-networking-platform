import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';



interface DashboardShellProps {
  children: React.ReactNode;
}

export default function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-sec-bg">
      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:block lg:w-64 border-r border-border bg-white">
        <Sidebar />
      </aside>

      {/* Main content */}
      <div className="flex min-h-screen min-w-0 flex-col lg:pl-64">
        <Header />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
    // <div className='bg-background min-h-screen'>
    //   <div className='flex min-h-screen'>
    //     <aside className='hidden w-64 fixed left-0 bottom-0 top-0 border-r border-border bg-white lg:block'>
    //       {/* sidebar */}
    //       <Sidebar />
    //     </aside>
    //     <div className='flex relative left-64 min-w-0 w-[calc(100%-256px)] flex-col bg-sec-bg overflow-hidden'>
    //       {/* header */}
    //       <Header />
    //       <main>
    //         {children}

    //       </main>
    //     </div>
    //   </div>
    // </div>
  );
}


