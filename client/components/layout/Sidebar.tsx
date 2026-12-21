"use client";

import { Bell, LayoutDashboardIcon, MessageSquareText, Settings, User, UsersRoundCollaboration, LogOutIcon, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { cn } from 'cn';
import { logout } from '@/features/auth/api/auth.api';
import React from 'react';
import { toast } from '../ui/toast';
import { useQueryClient } from '@tanstack/react-query';
import { navigationConfig } from "./navigation.config";
import { useAuth } from "@/hooks/queries/useAuth";
import { UserRole } from '@/features/auth/types/auth.types';



interface SidebarProps {
  onNavigate?: () => void;

}

const Sidebar: React.FC<SidebarProps> = ({ onNavigate }) => {

  const queryClient = useQueryClient();

  const pathname = usePathname();

  const router = useRouter();
  const { user } = useAuth();
  const navLinks = user
    ? navigationConfig[user.role as UserRole]
    : [];


  const handleLogout = async () => {
    try {
      const res = await logout();
      // Clear all cached server data
      queryClient.clear();

      toast.add({
        type: "success",
        description: res.message
      });
      router.replace("/auth/login");
      router.refresh();
    } catch (error) {
      const errMessage = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      toast.add({
        type: "error",
        description: errMessage
      });
    }
  }

  return (
    <aside className='flex h-full flex-col px-8'>
      <div className='pt-6'>
        <Link href="/dashboard" className='flex items-center gap-2'>
          <Image src="/images/logo.svg" height={100} width={100} alt='company logo' className='w-10 h-10' />
          <h6 className='font-bold font-jetBrainsMono'>OrbitGrad</h6>
        </Link>
      </div>
      <nav aria-label="Main navigation" className='flex-1 space-y-1 mt-16'>
        <ul className="space-y-3">
          {navLinks.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !== "/student" &&
                item.href !== "/graduate" &&
                item.href !== "/mentor" &&
                item.href !== "/recruiter" &&
                pathname.startsWith(`${item.href}/`));

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "py-3 hover:bg-main px-4 rounded-md w-full flex items-center gap-2",
                    isActive
                      ? "bg-main text-primary font-semibold"
                      : "font-medium"
                  )}
                >
                  <Icon size={18} />
                  <span className="text-14 text-wrap">
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

      </nav>
      <button onClick={handleLogout} className='flex justify-start pb-2 gap-3 items-center font-semibold cursor-pointer'>
        <LogOutIcon size={20} />
        Log out
      </button>
    </aside>
  );
}

export default Sidebar;
