"use client";

import { Shield, CheckCircle, AlertCircle, Lock, X } from "lucide-react";
import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface SecurityStatus {
  id: string;
  label: string;
  status: "secure" | "warning" | "critical";
  description: string;
}

const securityStatuses: SecurityStatus[] = [
  {
    id: "1",
    label: "Two-Factor Authentication",
    status: "secure",
    description: "Enabled",
  },
  {
    id: "2",
    label: "Password Strength",
    status: "secure",
    description: "Strong",
  },
  {
    id: "3",
    label: "Recent Login Activity",
    status: "warning",
    description: "New device detected",
  },
  {
    id: "4",
    label: "Session Management",
    status: "secure",
    description: "Active sessions: 2",
  },
];

interface SidebarSecurityProps {
  children: React.ReactNode;
}

export const SidebarSecurity: React.FC<SidebarSecurityProps> = ({
  children,
}) => {
  const [open, setOpen] = useState(false);

  const getStatusIcon = (status: SecurityStatus["status"]) => {
    switch (status) {
      case "secure":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "warning":
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case "critical":
        return <AlertCircle className="w-5 h-5 text-red-500" />;
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent
        side="right"
        align="start"
        className="w-72 p-0"
        sideOffset={16}
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between bg-white dark:bg-gray-800">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Security</h3>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="py-2 bg-white dark:bg-gray-800">
          {securityStatuses.map((status) => (
            <div
              key={status.id}
              className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              {getStatusIcon(status.status)}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {status.label}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{status.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 dark:hover:bg-orange-600 transition-colors text-sm font-medium">
            <Lock className="w-4 h-4" />
            Security Settings
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
};
