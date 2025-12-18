"use client";

import { Star, Trash2, X } from "lucide-react";
import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface Favorite {
  id: string;
  name: string;
  type: "dashboard" | "wallet" | "report";
  icon?: string;
}

const mockFavorites: Favorite[] = [
  {
    id: "1",
    name: "Monthly Summary",
    type: "dashboard",
    icon: "📊",
  },
  {
    id: "2",
    name: "Primary Checking",
    type: "wallet",
    icon: "💳",
  },
  {
    id: "3",
    name: "Investment Portfolio",
    type: "wallet",
    icon: "📈",
  },
];

interface SidebarFavoritesProps {
  children: React.ReactNode;
}

export const SidebarFavorites: React.FC<SidebarFavoritesProps> = ({
  children,
}) => {
  const [favorites, setFavorites] = useState<Favorite[]>(mockFavorites);
  const [open, setOpen] = useState(false);

  const handleRemove = (id: string) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== id));
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent
        side="right"
        align="start"
        className="w-64 p-0"
        sideOffset={16}
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between bg-white dark:bg-gray-800">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Favorites</h3>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
        <div className="py-2 max-h-96 overflow-y-auto bg-white dark:bg-gray-800">
          {favorites.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">No favorites yet</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {favorites.map((favorite) => (
                <div
                  key={favorite.id}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                >
                  <div className="text-xl">{favorite.icon || "⭐"}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {favorite.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                      {favorite.type}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemove(favorite.id)}
                    className="p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};
