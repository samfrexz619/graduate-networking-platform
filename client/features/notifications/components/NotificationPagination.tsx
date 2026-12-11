"use client";

import React from 'react';
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { NotificationPagination as PaginationData } from "../types/notification.types";

interface NotificationPaginationProps {
  pagination: PaginationData;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

const NotificationPagination: React.FC<NotificationPaginationProps> = ({ pagination, onPageChange, isLoading }) => {
  if (pagination.totalPages <= 1) return null;
  return (
    <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-gray-500">
        Page {pagination.currentPage} of {pagination.totalPages}
        <span className="ml-2">
          ({pagination.totalNotifications} notifications)
        </span>
      </p>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={!pagination.hasPreviousPage || isLoading}
          onClick={() => onPageChange(pagination.currentPage - 1)}
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Previous
        </Button>

        <Button
          variant="outline"
          size="sm"
          disabled={!pagination.hasNextPage || isLoading}
          onClick={() => onPageChange(pagination.currentPage + 1)}
        >
          Next
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

export default NotificationPagination