"use client";

import { Search, TrendingUp, FileText, DollarSign, X } from "lucide-react";
import { useState, useEffect } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { AdvancedSearchModal } from "@/components/dashboard/search/AdvancedSearchModal";
import { bg, text, border, components, cn } from "@/lib/theme";

interface SearchResult {
  id: string;
  title: string;
  type: "transaction" | "wallet" | "report";
  description?: string;
}

const mockSearchResults: SearchResult[] = [
  {
    id: "1",
    title: "Transaction #0399070",
    type: "transaction",
    description: "Guy Hawkins - $35.80",
  },
  {
    id: "2",
    title: "Primary Checking",
    type: "wallet",
    description: "Chase Bank - $12,450.00",
  },
  {
    id: "3",
    title: "Monthly Report",
    type: "report",
    description: "May 2024 Financial Summary",
  },
  {
    id: "4",
    title: "Transaction #1648250",
    type: "transaction",
    description: "Robert Fox - $23.00",
  },
];

interface SidebarSearchProps {
  children: React.ReactNode;
}

export const SidebarSearch: React.FC<SidebarSearchProps> = ({ children }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    if (query.trim()) {
      const filtered = mockSearchResults.filter(
        (result) =>
          result.title.toLowerCase().includes(query.toLowerCase()) ||
          result.description?.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const getIcon = (type: SearchResult["type"]) => {
    switch (type) {
      case "transaction":
        return <DollarSign className="w-4 h-4" />;
      case "wallet":
        return <TrendingUp className="w-4 h-4" />;
      case "report":
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent
        side="right"
        align="start"
        className="w-80 p-0"
        sideOffset={16}
      >
        <div className={cn("p-4 border-b", bg.dropdown, border.default)}>
          <div className="flex items-center gap-2 mb-3">
            <Search className={cn("w-5 h-5", text.secondary)} />
            <h3 className={cn("font-semibold", text.primary)}>Search</h3>
            <button
              onClick={() => setOpen(false)}
              className="ml-auto p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <X className={cn("w-4 h-4", text.secondary)} />
            </button>
          </div>
          <div className="relative">
            <Search
              className={cn(
                "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4",
                text.muted
              )}
            />
            <input
              type="text"
              placeholder="Search transactions, wallets..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={cn(components.input, "pl-10")}
              autoFocus
            />
          </div>
        </div>

        <div className={cn("p-4", bg.dropdown)}>
          {query && (
            <div className="max-h-96 overflow-y-auto">
              {results.length === 0 ? (
                <div className="p-8 text-center">
                  <p className={cn("text-sm", text.tertiary)}>
                    No results found
                  </p>
                </div>
              ) : (
                <div className={cn("divide-y", border.default)}>
                  {results.map((result) => (
                    <div
                      key={result.id}
                      className={cn(
                        "p-4 cursor-pointer transition-colors",
                        "hover:bg-gray-50 dark:hover:bg-gray-700"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center",
                            "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
                          )}
                        >
                          {getIcon(result.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className={cn("text-sm font-medium", text.primary)}
                          >
                            {result.title}
                          </p>
                          {result.description && (
                            <p className={cn("text-xs", text.tertiary)}>
                              {result.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {!query && (
            <div className="p-8 text-center space-y-4">
              <p className={cn("text-sm", text.tertiary)}>
                Start typing to search...
              </p>
              <button
                onClick={() => {
                  setOpen(false);
                  setShowAdvanced(true);
                }}
                className={cn(
                  "text-sm px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                )}
              >
                Open Advanced Search
              </button>
            </div>
          )}
        </div>
      </PopoverContent>
      <AdvancedSearchModal
        isOpen={showAdvanced}
        onClose={() => setShowAdvanced(false)}
      />
    </Popover>
  );
};
