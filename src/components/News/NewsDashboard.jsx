import React, { useState } from 'react';
import NewsControls from './NewsControls';
import { Newspaper, ChevronDown, Calendar, ExternalLink, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function NewsDashboard({ newsData }) {
  const { 
    articles, 
    isLoading, 
    refreshNews, 
    searchQuery, 
    setSearchQuery, 
    sortBy, 
    setSortBy 
  } = newsData;

  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4 pb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Newspaper className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold">Breaking News</h2>
        </div>
        
        <NewsControls 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          refreshNews={refreshNews}
          isLoading={isLoading}
        />
      </div>
      
      {isLoading && articles.length === 0 ? (
        <div className="flex flex-col gap-3 animate-pulse">
          {[1, 2, 3, 4, 5].map(n => (
            <div key={n} className="bg-muted rounded-xl h-20 w-full"></div>
          ))}
        </div>
      ) : articles.length > 0 ? (
        <div className="flex flex-col gap-3 overflow-y-auto pb-4 pr-2">
          {articles.map((article, idx) => {
            const isExpanded = expandedId === idx;
            const imageUrl = article.urlToImage || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80';
            
            return (
              <div 
                key={`${article.url}-${idx}`} 
                className={`bg-card border border-border rounded-xl shadow-sm transition-all overflow-hidden ${isExpanded ? 'ring-1 ring-border/50' : 'hover:bg-muted/30'}`}
              >
                {/* Accordion Header (Collapsed State) */}
                <div 
                  className="flex items-center p-3 cursor-pointer"
                  onClick={() => toggleExpand(idx)}
                >
                  <img 
                    src={imageUrl} 
                    alt="" 
                    className="w-16 h-16 rounded-md object-cover flex-shrink-0"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80'; }}
                  />
                  <div className="ml-4 flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-semibold text-primary">{article.source?.name || 'Unknown'}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {formatDistanceToNow(new Date(article.publishedAt))} ago</span>
                    </div>
                    <h3 className="font-medium text-base truncate">{article.title}</h3>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 flex items-center justify-center transition-transform duration-300" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Accordion Body (Expanded State) */}
                <div 
                  className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <div className="p-4 pt-0 mt-2 border-t border-border/50 text-sm text-muted-foreground flex flex-col gap-3">
                      <p className="leading-relaxed">{article.description || 'No description available.'}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs flex items-center gap-1 font-medium text-foreground">
                          <User className="w-3.5 h-3.5" /> {article.author || 'Editorial Staff'}
                        </span>
                        <a 
                          href={article.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-1.5 bg-muted hover:bg-muted/80 text-foreground text-xs font-medium rounded-md transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Read Full Article <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-muted-foreground bg-muted/30 rounded-xl border border-dashed border-border">
          <p>No news articles found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
