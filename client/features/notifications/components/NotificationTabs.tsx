"use client";

import React from 'react';
import type { NotificationCategoryFilter } from "../types/notification.types";
import { cn } from "@/lib/utils";


interface NotificationTabsProps {
  activeCategory: NotificationCategoryFilter;
  onCategoryChange: (category: NotificationCategoryFilter) => void;
}


const categories: {
  label: string;
  value: NotificationCategoryFilter;
}[] = [
    { label: "All", value: "all" },
    { label: "Connections", value: "connections" },
    { label: "Career", value: "career" },
    { label: "Events", value: "events" },
    { label: "Account", value: "account" },
  ]

const NotificationTabs = ({ activeCategory, onCategoryChange }: NotificationTabsProps) => {
  return (
    <div className="overflow-x-auto border-b border-gray-200">
      <div className="flex min-w-max gap-6">
        {categories.map((category) => {
          const isActive = activeCategory === category.value;

          return (
            <button
              key={category.value}
              type="button"
              onClick={() => onCategoryChange(category.value)}
              aria-pressed={isActive}
              className={cn(
                "relative whitespace-nowrap pb-3 text-sm font-medium transition-colors",
                isActive
                  ? "text-purple-700"
                  : "text-gray-500 hover:text-gray-900"
              )}
            >
              {category.label}

              {isActive && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-purple-600" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  )
}

export default NotificationTabs