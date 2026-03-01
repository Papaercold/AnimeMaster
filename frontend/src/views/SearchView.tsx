import React, { useState, useEffect } from 'react';
import { Search, Filter, Sparkles, AlertCircle, Calendar, Tag, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import { MediaCard } from '../components/MediaCard';
import { BaseItem, MediaType } from '../types';
import { API_BASE } from '../utils';

interface SearchViewProps {
  onOpenDetails: (id: number, type: MediaType) => void;
}

const GENRES = [
  { id: '', name: 'All Genres' },
  { id: '1', name: 'Action' },
  { id: '2', name: 'Adventure' },
  { id: '4', name: 'Comedy' },
  { id: '8', name: 'Drama' },
  { id: '10', name: 'Fantasy' },
  { id: '14', name: 'Horror' },
  { id: '7', name: 'Mystery' },
  { id: '22', name: 'Romance' },
  { id: '24', name: 'Sci-Fi' },
  { id: '36', name: 'Slice of Life' },
  { id: '30', name: 'Sports' },
  { id: '37', name: 'Supernatural' },
];

const RATINGS = [
  { id: '', name: 'All Ages' },
  { id: 'g', name: 'G (All)' },
  { id: 'pg', name: 'PG (Children)' },
  { id: 'pg13', name: 'PG-13 (Teens)' },
  { id: 'r17', name: 'R-17+ (Violence)' },
];

const YEARS = Array.from({ length: 11 }, (_, i) => 2025 - i);

const SearchSkeleton = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
    {[...Array(10)].map((_, i) => (
      <div key={i} className="aspect-[2/3] bg-slate-800/50 rounded-xl animate-pulse" />
    ))}
  </div>
);

export const SearchView = ({ onOpenDetails }: SearchViewProps) => {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<MediaType>('anime');
  const [sort, setSort] = useState('score');
  
  const [genre, setGenre] = useState('');
  const [rating, setRating] = useState('');
  const [year, setYear] = useState('');

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [jumpPage, setJumpPage] = useState(''); 

  const [results, setResults] = useState<BaseItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const performSearch = async (targetPage: number) => {
    setIsSearching(true);
    setError(null);

    try {
      let url = `${API_BASE}/api/search?type=${type}&sort=${sort}&page=${targetPage}`;
      
      if (query.trim()) url += `&q=${encodeURIComponent(query)}`;
      if (genre) url += `&genre=${genre}`;
      if (rating) url += `&rating=${rating}`;
      if (year) url += `&year=${year}`;

      console.log("Fetching:", url);

      const res = await fetch(url);
      if (!res.ok) throw new Error('Search failed');

      const data = await res.json();
      const items = data.data || [];
      
      setResults(items);
      
      const lastPage = data.pagination?.last_visible_page || 1;
      setTotalPages(lastPage);
      
    } catch (err) {
      console.error(err);
      setError("搜索服务繁忙，请稍后再试");
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setPage(1);
    performSearch(1);
  };

  const changePage = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
    performSearch(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseInt(jumpPage);
    if (p && p >= 1 && p <= totalPages) {
      changePage(p);
      setJumpPage('');
    }
  };

  const getPageNumbers = () => {
    let start = Math.max(1, page - 2);
    let end = Math.min(totalPages, start + 4);
    
    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }
    
    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="min-h-screen pb-20">
      <div className="sticky top-0 z-30 bg-[#020617]/90 backdrop-blur-xl border-b border-rose-900/30 pb-6 pt-2 -mx-8 px-8 mb-8 shadow-2xl shadow-rose-900/10">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="text-rose-500 w-6 h-6" />
          <h2 className="text-2xl font-bold text-white">Search Database</h2>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col gap-4">
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-300/50 w-5 h-5 group-focus-within:text-rose-400 transition-colors" />
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search for ${type} (e.g. Naruto)...`}
                className="w-full bg-slate-900/50 text-white pl-12 pr-4 py-3 rounded-xl border border-slate-700 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 outline-none transition-all placeholder:text-slate-600"
              />
            </div>
            
            <div className="flex gap-2 shrink-0">
               <select 
                value={type} 
                onChange={(e) => setType(e.target.value as MediaType)}
                className="bg-slate-900/50 text-white px-4 py-3 rounded-xl border border-slate-700 outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="anime" className="text-slate-900">Anime</option>
                <option value="manga" className="text-slate-900">Manga</option>
              </select>
              
              <button 
                type="submit"
                disabled={isSearching}
                className="bg-rose-600 hover:bg-rose-500 text-white px-8 py-3 rounded-xl font-bold transition-all disabled:opacity-50 shadow-lg shadow-rose-600/20 active:scale-95"
              >
                {isSearching ? '...' : 'Go'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 items-center text-sm">
            
            <div className="flex items-center bg-slate-900/50 rounded-lg border border-slate-700 px-3 py-2">
              <Filter className="w-4 h-4 text-slate-400 mr-2" />
              <select 
                value={sort} 
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent text-white outline-none cursor-pointer"
              >
                <option value="score" className="text-slate-900">Top Rated</option>
                <option value="popularity" className="text-slate-900">Most Popular</option>
                <option value="year" className="text-slate-900">Newest</option>
                <option value="title" className="text-slate-900">A-Z</option>
              </select>
            </div>

            <div className="flex items-center bg-slate-900/50 rounded-lg border border-slate-700 px-3 py-2">
              <Tag className="w-4 h-4 text-slate-400 mr-2" />
              <select 
                value={genre} 
                onChange={(e) => setGenre(e.target.value)}
                className="bg-transparent text-white outline-none cursor-pointer max-w-[120px]"
              >
                {GENRES.map(g => (
                  <option key={g.id} value={g.id} className="text-slate-900">{g.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center bg-slate-900/50 rounded-lg border border-slate-700 px-3 py-2">
              <Shield className="w-4 h-4 text-slate-400 mr-2" />
              <select 
                value={rating} 
                onChange={(e) => setRating(e.target.value)}
                className="bg-transparent text-white outline-none cursor-pointer"
              >
                {RATINGS.map(r => (
                  <option key={r.id} value={r.id} className="text-slate-900">{r.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center bg-slate-900/50 rounded-lg border border-slate-700 px-3 py-2">
              <Calendar className="w-4 h-4 text-slate-400 mr-2" />
              <select 
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="bg-transparent text-white outline-none cursor-pointer"
              >
                <option value="" className="text-slate-900">All Years</option>
                {YEARS.map(y => (
                  <option key={y} value={y} className="text-slate-900">{y}</option>
                ))}
              </select>
            </div>

          </div>
        </form>
      </div>

      {error && (
        <div className="mb-8 bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {isSearching ? (
        <SearchSkeleton />
      ) : results.length === 0 ? (
        <div className="text-center py-24 text-slate-500 flex flex-col items-center animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
             <Filter className="w-10 h-10 text-slate-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-300 mb-2">Ready to Search</h3>
          <p className="text-slate-500 max-w-sm">
            Use the filters above to explore.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
            {results.map((item, index) => (
              <MediaCard 
                key={item.mal_id} 
                item={item} 
                rank={(page - 1) * 25 + index + 1} 
                onClick={() => onOpenDetails(item.mal_id, type)} 
              />
            ))}
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center gap-4 py-8 text-sm select-none">
            
            <div className="flex items-center bg-slate-800/50 rounded-lg p-1 border border-slate-700">
              
              <button
                onClick={() => changePage(1)}
                disabled={page === 1 || isSearching}
                className="px-3 py-2 text-slate-400 hover:text-white disabled:opacity-30 transition"
              >
                First
              </button>

              <button
                onClick={() => changePage(page - 1)}
                disabled={page === 1 || isSearching}
                className="px-3 py-2 text-slate-400 hover:text-white disabled:opacity-30 transition border-l border-slate-700/50"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex mx-1">
                {getPageNumbers().map(p => (
                  <button
                    key={p}
                    onClick={() => changePage(p)}
                    disabled={isSearching}
                    className={`w-9 h-9 flex items-center justify-center rounded-md font-medium transition-all mx-0.5 ${
                      page === p 
                        ? 'bg-rose-600 text-white shadow-lg shadow-rose-900/50 scale-105' 
                        : 'text-slate-400 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <button
                onClick={() => changePage(page + 1)}
                disabled={page === totalPages || isSearching}
                className="px-3 py-2 text-slate-400 hover:text-white disabled:opacity-30 transition border-r border-slate-700/50"
              >
                <ChevronRight size={16} />
              </button>

              <button
                onClick={() => changePage(totalPages)}
                disabled={page === totalPages || isSearching}
                className="px-3 py-2 text-slate-400 hover:text-white disabled:opacity-30 transition"
              >
                Last
              </button>
            </div>

            <div className="flex items-center gap-4 text-slate-500">
              <span>Total <strong className="text-slate-300">{totalPages}</strong> pages</span>
              
              <form onSubmit={handleJumpSubmit} className="flex items-center gap-2">
                <input 
                  type="number" 
                  min="1" 
                  max={totalPages}
                  placeholder="Page"
                  value={jumpPage}
                  onChange={(e) => setJumpPage(e.target.value)}
                  className="w-16 bg-slate-800 border border-slate-700 rounded-md py-1.5 px-2 text-center text-white outline-none focus:border-rose-500 transition text-sm"
                />
                <button 
                  type="submit"
                  disabled={!jumpPage || isSearching}
                  className="bg-slate-700 hover:bg-rose-600 text-white px-3 py-1.5 rounded-md text-sm font-medium transition disabled:opacity-50"
                >
                  Go
                </button>
              </form>
            </div>
            
          </div>
        </>
      )}
    </div>
  );
};