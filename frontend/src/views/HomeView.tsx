import React, { useState, useEffect } from 'react';
import { TrendingUp, BookOpen, Zap, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { MediaCard } from '../components/MediaCard';
import { BaseItem, MediaType } from '../types';
import { API_BASE } from '../utils';

interface HomeViewProps {
  onOpenDetails: (id: number, type: MediaType) => void;
}

const SkeletonLoader = () => (
  <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="min-w-[200px] h-[300px] bg-slate-800 rounded-2xl animate-pulse flex-shrink-0" />
    ))}
  </div>
);

export const HomeView = ({ onOpenDetails }: HomeViewProps) => {
  const [topAnime, setTopAnime] = useState<BaseItem[]>([]);
  const [topManga, setTopManga] = useState<BaseItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [animeRes, mangaRes] = await Promise.all([
          fetch(`${API_BASE}/api/top/anime`),
          fetch(`${API_BASE}/api/top/manga`)
        ]);

        const animeData = await animeRes.json();
        const mangaData = await mangaRes.json();

        setTopAnime(animeData.data || []);
        setTopManga(mangaData.data || []);
      } catch (e) {
        console.error("Failed to load data", e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  
/*This frontend module is totally AI produced.*/
  return (
    <div className="space-y-10 pb-10 overflow-hidden bg-[#0a0a0a]">
      
      {/* --- V3.5: Compact Chaos Mode (Compact Japanese Maximalism) --- */}
      {/* Height reduced from 600px to 420px (md:h-[450px]) to reveal content below */}
      <div className="relative h-[420px] md:h-[450px] w-full mt-4 mb-8 isolate group">
        
        {/* Background Image + Manga Halftone Dots */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden z-0 border-b-4 border-slate-800">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-[center_30%] opacity-40 mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_2px,transparent_2px)] [background-size:20px_20px] opacity-20" />
            {/* Sunburst Background */}
            <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(255,255,255,0.05)_0deg,transparent_10deg,rgba(255,255,255,0.05)_20deg,transparent_30deg)] animate-spin-slow opacity-30" style={{ animationDuration: '20s' }} />
        </div>

        {/* Core Content Area */}
        <div className="relative z-10 w-full h-full max-w-7xl mx-auto flex items-center justify-center">

            {/* 1. Top-Left Sticker (Reduced Font Size) */}
            <div className="absolute top-6 left-4 md:left-12 rotate-[-5deg] z-20">
                <div className="bg-[#ff0080] text-white font-black text-lg md:text-3xl px-4 py-1 border-2 border-white shadow-[3px_3px_0_#000] skew-x-[-10deg]">
                    <Zap size={16} className="inline-block mr-1 fill-yellow-300 text-yellow-300" />
                    OTAKU COLLECTION
                </div>
            </div>

            {/* 2. Right Vertical Banner (Scaled down to fit height) */}
            <div className="absolute top-4 right-4 md:right-7 h-[90%] flex flex-col justify-center gap-2 z-10 pointer-events-none opacity-90 scale-115">
                <div className="bg-yellow-400 text-black font-black text-2xl py-4 px-2 writing-vertical-rl border-2 border-black shadow-[4px_4px_0_rgba(0,0,0,1)] rotate-2 ">
                     究極のデータベース
                </div>
                <div className="bg-cyan-400 text-black font-black text-xl py-4 px-2 writing-vertical-rl border-2 border-black shadow-[4px_4px_0_rgba(0,0,0,1)] -rotate-1">
                    アニメ・漫画NOW!
                </div>
            </div>

            {/* 3. Center: Compact Explosive Title */}
            <div className="relative z-30 text-center mt-4">
                
                {/* Line 1: UNLEASH (Font size reduced: 10rem -> 7rem) */}
                <div className="relative inline-block mb-[-15px] z-20">
                    <div className="absolute inset-0 bg-yellow-400 scale-110 rotate-[-2deg] z-[-1]" 
                         style={{ clipPath: 'polygon(5% 0, 100% 0%, 95% 100%, 0% 100%)' }}></div>
                    <h1 className="text-7xl md:text-9xl font-black italic tracking-wide text-black transform -skew-x-12"
                        style={{ fontFamily: "'Bangers', 'Impact', sans-serif", WebkitTextStroke: '1px white' }}>
                        UNLEASH
                    </h1>
                </div>

                {/* Line 2: YOUR */}
                <div className="relative z-30 rotate-3 my-1">
                      <span className="bg-black text-white text-2xl md:text-4xl font-black px-3 py-1 skew-x-[-20deg] inline-block shadow-[3px_3px_0_#ff0080]">
                        YOUR
                      </span>
                </div>

                {/* Line 3: INNER SPIRIT */}
                <div className="relative z-10">
                    <h1 className="text-7xl md:text-9xl font-bold italic tracking-wide text-white transform -skew-x-12 leading-[0.85]"
                        style={{ 
                            fontFamily: "'Bangers', 'Impact', sans-serif", 
                            textShadow: '4px 4px 0 #4f46e5, 8px 8px 0 #000' 
                        }}>
                        INNER SPIRIT
                    </h1>
                </div>
            </div>

            {/* Bottom-Left Badge */}
            <div className="absolute bottom-13 left-8 rotate-[-8deg] z-40 hidden md:block scale-150">
                 <div className="bg-white text-black font-bold p-3 border-2 border-black shadow-[4px_4px_0_#000] max-w-[150px] text-center rounded-xl rounded-bl-none text-xs">
                    <p>Dive into the infinite worlds!</p>
                 </div>
            </div>
            
            {/* Background Decorative Star */}
            <div className="absolute top-16 left-[20%] z-0 hidden md:block">
                <Star className="w-16 h-16 text-yellow-400 fill-yellow-400 animate-pulse" style={{ filter: 'drop-shadow(3px 3px 0 #000)' }} />
            </div>

             {/* Bottom-Right Tagline */}
             <div className="absolute bottom-4 right-4 z-30 hidden md:block">
                <p className="text-white text-lg font-bold bg-black/80 px-3 py-1 rotate-1 backdrop-blur-sm border-l-4 border-[#ff0080]">
                   Your legend begins now
                </p>
             </div>

        </div>
      </div>

      {/* Top Anime Section */}
      <section>
        <div className="flex items-center gap-3 mb-6 px-4">
          <div className="bg-yellow-400 p-1.5 border-2 border-black shadow-[3px_3px_0_#000]">
            <TrendingUp className="text-black w-5 h-5" />
          </div>
          <h2 className="text-3xl font-black text-white italic tracking-wider uppercase" style={{ fontFamily: "'Bangers', sans-serif", textShadow: '2px 2px 0 #000' }}>
            Top Airing Anime
          </h2>
        </div>
        {loading ? <SkeletonLoader /> : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 px-4">
            {topAnime.map((item, index) => (
              <MediaCard key={item.mal_id} item={item} rank={index + 1} onClick={() => onOpenDetails(item.mal_id, 'anime')} />
            ))}
          </div>
        )}
      </section>

      {/* Top Manga Section */}
      <section>
        <div className="flex items-center gap-3 mb-6 px-4">
            <div className="bg-[#ff0080] p-1.5 border-2 border-black shadow-[3px_3px_0_#000]">
                 <BookOpen className="text-white w-5 h-5" />
            </div>
          <h2 className="text-3xl font-black text-white italic tracking-wider uppercase" style={{ fontFamily: "'Bangers', sans-serif", textShadow: '2px 2px 0 #000' }}>
            Top Manga
          </h2>
        </div>
        {loading ? <SkeletonLoader /> : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 px-4">
            {topManga.map((item, index) => (
              <MediaCard key={item.mal_id} item={item} rank={index + 1} onClick={() => onOpenDetails(item.mal_id, 'manga')} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};