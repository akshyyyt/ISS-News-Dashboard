import React from 'react';
import { Search, SlidersHorizontal, RefreshCw } from 'lucide-react';

export default function NewsControls({ 
  searchQuery, 
  setSearchQuery, 
  sortBy, 
  setSortBy, 
  refreshNews, 
  isLoading 
}) {
  return (
    <div className="flex flex-1 items-center justify-end gap-3">
      <div className="relative w-full max-w-[200px] sm:max-w-xs">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-3.5 w-3.5 text-muted-foreground" />
        </div>
        <input
          type="text"
          className="block w-full pl-9 pr-3 py-1.5 border border-border rounded-md bg-card focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-md border border-border">
        <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground ml-1.5" />
        <select
          className="bg-transparent border-none text-xs focus:ring-0 cursor-pointer pr-4"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="Date">Latest First</option>
          <option value="Source">By Source</option>
        </select>
      </div>
      
      <button
        onClick={refreshNews}
        disabled={isLoading}
        className="flex items-center justify-center p-1.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
        title="Refresh News"
      >
        <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
      </button>
    </div>
  );
}
