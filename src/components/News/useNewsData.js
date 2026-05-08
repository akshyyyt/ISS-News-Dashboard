import { useState, useEffect, useCallback } from 'react';
import { useToast } from '../../context/ToastContext';

const CACHE_KEY = 'news_cache';
const CACHE_TIME = 15 * 60 * 1000; // 15 minutes

const MOCK_NEWS = [
  {
    title: "SpaceX Crew Dragon docks with ISS",
    source: { name: "SpaceNews" },
    author: "Jane Doe",
    publishedAt: new Date().toISOString(),
    description: "The latest commercial crew mission has successfully docked with the International Space Station.",
    url: "#",
    urlToImage: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=800&q=80"
  },
  {
    title: "Astronauts conduct spacewalk to upgrade solar arrays",
    source: { name: "NASA" },
    author: "John Smith",
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    description: "Two astronauts spent 7 hours outside the station to install new roll-out solar arrays.",
    url: "#",
    urlToImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80"
  },
  {
    title: "New experiments arrive at the station",
    source: { name: "Science Daily" },
    author: "Alice Johnson",
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    description: "A cargo resupply ship has delivered tons of science experiments to the orbital outpost.",
    url: "#",
    urlToImage: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&q=80"
  }
];

export function useNewsData() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Date'); // 'Date' or 'Source'
  const { addToast } = useToast();

  const fetchNews = useCallback(async (forceRefresh = false) => {
    setIsLoading(true);
    try {
      // Check cache first
      if (!forceRefresh) {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { data, timestamp } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TIME) {
            setArticles(data);
            setIsLoading(false);
            return;
          }
        }
      }

      const apiKey = import.meta.env.VITE_NEWS_API_KEY;
      if (!apiKey) {
        console.warn("No VITE_NEWS_API_KEY provided. Using mock data.");
        setArticles(MOCK_NEWS);
        localStorage.setItem(CACHE_KEY, JSON.stringify({ data: MOCK_NEWS, timestamp: Date.now() }));
        setIsLoading(false);
        if (forceRefresh) addToast('News refreshed (Mock Data)', 'info');
        return;
      }

      const res = await fetch(`https://newsapi.org/v2/everything?q=International%20Space%20Station&sortBy=publishedAt&pageSize=20&apiKey=${apiKey}`);
      if (!res.ok) throw new Error('Failed to fetch news');
      const json = await res.json();
      
      const validArticles = (json.articles || []).filter(a => a.title && a.title !== '[Removed]');
      
      setArticles(validArticles);
      localStorage.setItem(CACHE_KEY, JSON.stringify({ data: validArticles, timestamp: Date.now() }));
      
      if (forceRefresh) addToast('News refreshed', 'success');

    } catch (err) {
      console.error(err);
      addToast('Failed to fetch news. Using cache or mock data.', 'error');
      // Fallback to cache if error
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        setArticles(JSON.parse(cached).data);
      } else {
        setArticles(MOCK_NEWS);
      }
    } finally {
      setIsLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  // Derived state for filtering/sorting
  const filteredArticles = articles
    .filter(a => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return a.title?.toLowerCase().includes(q) || a.description?.toLowerCase().includes(q);
    })
    .sort((a, b) => {
      if (sortBy === 'Date') {
        return new Date(b.publishedAt) - new Date(a.publishedAt);
      } else {
        return (a.source?.name || '').localeCompare(b.source?.name || '');
      }
    })
    .slice(0, 10);

  return { 
    articles: filteredArticles, 
    rawArticles: articles, // needed for charts
    isLoading, 
    refreshNews: () => fetchNews(true),
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy
  };
}
