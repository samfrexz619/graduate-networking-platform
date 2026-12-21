"use client";
import React, { useState } from 'react';
import { Bell, Menu, X } from 'lucide-react';
import Link from 'next/link';

import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useAuth } from '@/hooks/queries/useAuth';
import Sidebar from './Sidebar';



const roleLabels = {
  student: "Student",
  graduate: "Graduate",
  mentor: "Mentor",
  recruiter: "Recruiter",
}

const Header: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);


  const initials = user
    ? `${user?.firstName[0] ?? ""}${user?.lastName[0] ?? ""}`.toUpperCase() : "";

  const roleLabel = user
    ? roleLabels[user.role as keyof typeof roleLabels]
    : "";

  return (
    <>
      <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-border bg-white px-4 sm:px-6 lg:px-8">
        {/* Mobile navigation toggle */}
        <button
          type="button"
          onClick={() => setIsMobileNavOpen((prev) => !prev)}
          aria-label={isMobileNavOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMobileNavOpen}
          className="rounded-md p-2 hover:bg-main lg:hidden"
        >
          {isMobileNavOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* User information */}
        <div className="ml-auto flex items-center gap-4">
          <Link
            href="/notifications"
            aria-label="Notifications"
            className="rounded-full p-2 hover:bg-main"
          >
            <Bell size={21} className="text-muted-foreground" />
          </Link>

          {!isLoading && user && (
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-foreground">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {roleLabel}
                </p>
              </div>

              <Avatar className="bg-primary text-white">
                <AvatarImage
                  src={user.profilePicture}
                  alt={`${user.firstName} ${user.lastName}`}
                />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            </div>
          )}
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={() => setIsMobileNavOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <aside className="absolute inset-y-0 left-0 z-10 w-72 max-w-[85vw] bg-white shadow-xl">
            <div className="flex h-full flex-col">
              <div className="flex justify-end border-b border-border p-4">
                <button
                  type="button"
                  onClick={() => setIsMobileNavOpen(false)}
                  aria-label="Close navigation"
                  className="rounded-md p-2 hover:bg-main"
                >
                  <X size={20} />
                </button>
              </div>

              <Sidebar
                onNavigate={() => setIsMobileNavOpen(false)}
              />
            </div>
          </aside>
        </div>
      )}
    </>
    // <header className='w-full bg-white h-20 border-b border-border px-8 flex justify-between items-center'>
    //   <div>

    //   </div>
    //   <div className='flex items-center gap-2'>
    //     <Bell color='#64748B' />
    //     <Avatar className="bg-primary text-white grid place-items-center">

    //       <AvatarFallback> {initials}</AvatarFallback>
    //     </Avatar>
    //   </div>
    // </header>
  );
}

export default Header;
