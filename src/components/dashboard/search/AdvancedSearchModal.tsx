'use client';

import { useState, useEffect, useRef } from 'react';
import { BaseModal } from '@/components/ui/BaseModal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Search, X, Clock, Filter } from 'lucide-react';
import { useSearchStore } from '@/store/searchStore';
import { SearchResult, SearchFilters } from '@/lib/search-service';
import { text, cn } from '@/lib/theme';
import Link from 'next/link';

interface AdvancedSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const getTypeIcon = (type: SearchResult['type']) => {
  switch (type) {
    case 'transaction':
      return '💰';
    case 'wallet':
      return '💳';
    case 'activity':
      return '📊';
    case 'receipt':
      return '🧾';
    case 'investment':
      return '📈';
    default:
      return '📄';
  }
};

const getTypeLabel = (type: SearchResult['type']) => {
  return type.charAt(0).toUpperCase() + type.slice(1);
};

export const AdvancedSearchModal: React.FC<AdvancedSearchModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    query,
    results,
    suggestions,
    recentSearches,
    loading,
    filters,
    setQuery,
    search,
    clearResults,
    clearRecentSearches,
    setFilters,
  } = useSearchStore();

  const [showFilters, setShowFilters] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      clearResults();
      return;
    }
    await search(searchQuery, filters);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(query);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    handleSearch(suggestion);
  };

  const handleRecentClick = (recent: string) => {
    setQuery(recent);
    handleSearch(recent);
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Advanced Search"
      maxWidth="2xl"
      showCloseButton={true}
    >
      <div className="space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className={cn('absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5', text.muted)} />
          <Input
            ref={inputRef}
            type="text"
            placeholder="Search transactions, wallets, activities, receipts, investments..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="pl-10 pr-10"
          />
          {query && (
            <button
              onClick={() => {
                setQuery('');
                clearResults();
              }}
              className={cn('absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700', text.secondary)}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filters Toggle */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn('flex items-center gap-2 text-sm', text.secondary, 'hover:text-gray-900 dark:hover:text-white')}
          >
            <Filter className="w-4 h-4" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
          {query && (
            <Button variant="primary" onClick={() => handleSearch(query)} disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </Button>
          )}
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Start Date"
                type="date"
                value={filters.dateRange?.start || ''}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    dateRange: { ...filters.dateRange, start: e.target.value || undefined },
                  })
                }
              />
              <Input
                label="End Date"
                type="date"
                value={filters.dateRange?.end || ''}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    dateRange: { ...filters.dateRange, end: e.target.value || undefined },
                  })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Min Amount"
                type="number"
                value={filters.amountRange?.min?.toString() || ''}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    amountRange: {
                      ...filters.amountRange,
                      min: e.target.value ? parseFloat(e.target.value) : undefined,
                    },
                  })
                }
              />
              <Input
                label="Max Amount"
                type="number"
                value={filters.amountRange?.max?.toString() || ''}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    amountRange: {
                      ...filters.amountRange,
                      max: e.target.value ? parseFloat(e.target.value) : undefined,
                    },
                  })
                }
              />
            </div>
          </div>
        )}

        {/* Suggestions */}
        {suggestions.length > 0 && !results.length && query && (
          <div>
            <p className={cn('text-xs font-medium mb-2', text.secondary)}>Suggestions</p>
            <div className="space-y-1">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className={cn('w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors', text.secondary)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Recent Searches */}
        {recentSearches.length > 0 && !query && !results.length && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className={cn('text-xs font-medium', text.secondary)}>Recent Searches</p>
              <button
                onClick={clearRecentSearches}
                className={cn('text-xs', text.tertiary, 'hover:text-gray-900 dark:hover:text-white')}
              >
                Clear
              </button>
            </div>
            <div className="space-y-1">
              {recentSearches.map((recent, index) => (
                <button
                  key={index}
                  onClick={() => handleRecentClick(recent)}
                  className={cn('w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2', text.secondary)}
                >
                  <Clock className="w-4 h-4" />
                  {recent}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {loading && (
          <div className="text-center py-8">
            <p className={cn('text-sm', text.secondary)}>Searching...</p>
          </div>
        )}

        {!loading && results.length > 0 && (
          <div>
            <p className={cn('text-xs font-medium mb-2', text.secondary)}>
              {results.length} result{results.length !== 1 ? 's' : ''} found
            </p>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {results.map((result) => (
                <Link
                  key={result.id}
                  href={result.url}
                  onClick={onClose}
                  className={cn(
                    'block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors',
                    'border border-gray-200 dark:border-gray-700'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{getTypeIcon(result.type)}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className={cn('font-medium', text.primary)}>{result.title}</p>
                        <span className={cn('text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700', text.secondary)}>
                          {getTypeLabel(result.type)}
                        </span>
                      </div>
                      {result.description && (
                        <p className={cn('text-sm mb-1', text.secondary)}>{result.description}</p>
                      )}
                      <div className="flex items-center gap-3 text-xs">
                        {result.amount && (
                          <span className={cn('font-medium', text.primary)}>{result.amount}</span>
                        )}
                        {result.date && (
                          <span className={cn(text.tertiary)}>{result.date}</span>
                        )}
                        {result.category && (
                          <span className={cn('px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700', text.tertiary)}>
                            {result.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {!loading && query && results.length === 0 && (
          <div className="text-center py-8">
            <p className={cn('text-sm', text.secondary)}>No results found</p>
          </div>
        )}
      </div>
    </BaseModal>
  );
};


