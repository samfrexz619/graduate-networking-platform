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

  );
}


