import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Check, Star, Users, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn, API_BASE } from '../utils';
import { BaseItem, MediaType, LibraryItem, CharacterItem, RecommendationItem } from '../types';
import { CharacterModal } from '../components/CharacterModal';

interface DetailsViewProps { 
  id: number;
  type: MediaType;
  onBack: () => void;
  library: LibraryItem[];
  addToLibrary: (item: BaseItem) => void;
}

export const DetailsView = ({ 
  id, 
  type, 
  onBack,
  library,
  addToLibrary 
}: DetailsViewProps) => {

  const [details, setDetails] = useState<BaseItem | null>(null);
  const [characters, setCharacters] = useState<CharacterItem[]>([]);
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'chars' | 'recs'>('overview');
  const [isAdding, setIsAdding] = useState(false);

  const [selectedCharId, setSelectedCharId] = useState<number | null>(null);
  const [charDetail, setCharDetail] = useState<any>(null);
  const [isCharLoading, setIsCharLoading] = useState(false);

  useEffect(() => {
    const loadDeepData = async () => {
      setLoading(true);
      try {
        const [detailRes, charRes, recRes] = await Promise.all([
          fetch(`https://api.jikan.moe/v4/${type}/${id}`),
          fetch(`https://api.jikan.moe/v4/${type}/${id}/characters`),
          fetch(`https://api.jikan.moe/v4/${type}/${id}/recommendations`)
        ]);

        const detailData = await detailRes.json();
        const charData = await charRes.json();
        const recData = await recRes.json();

        setDetails(detailData.data);
        setCharacters(charData.data || []);
        setRecommendations(recData.data || []);
      } catch (e) {
        console.error("Failed to load full details", e);
      } finally {
        setLoading(false);
      }
    };

    loadDeepData();
  }, [id, type]);

  const handleCharacterClick = async (charId: number) => {
    setSelectedCharId(charId);
    setIsCharLoading(true);
    setCharDetail(null);

    try {

      const res = await fetch(`${API_BASE}/api/character/${charId}`);
      if (!res.ok) throw new Error('Failed to fetch character details');
      
      const json = await res.json();
      setCharDetail(json.data || json); 
    } catch (e) {
      console.error(e);
    } finally {
      setIsCharLoading(false);
    }
  };

  const isInLibrary = library.some(i => i.mal_id === id);

  const handleAdd = async () => {
    if (!details || isInLibrary) return;

    const cleanItem = {
      mal_id: details.mal_id,
      title: details.title,
      type: type, 
      images: {
        jpg: {
          large_image_url: details.images?.jpg?.large_image_url || ""
        }
      },
      notes: ""
    };

    setIsAdding(true);
    try {
      await addToLibrary(cleanItem);
    } finally {
      setIsAdding(false);
    }
  };

  if (loading) return (
    <div className="h-full flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!details) return <div className="p-10 text-center">Failed to load data.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pb-20 relative"
    >
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft size={20} /> Back to Browse
      </button>

      <div className="flex flex-col md:flex-row gap-8 mb-12">
        <div className="w-full md:w-1/3 lg:w-1/4 flex-shrink-0">
          <div className="rounded-2xl overflow-hidden shadow-2xl shadow-indigo-900/20 border border-slate-700">
            <img src={details.images.jpg.large_image_url} alt={details.title} className="w-full h-auto" />
          </div>

          <button 
            onClick={handleAdd}
            disabled={isInLibrary || isAdding}
            className={cn(
              "w-full mt-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all",
              isInLibrary 
                ? "bg-green-500/10 text-green-400 border border-green-500/50 cursor-default"
                : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 disabled:opacity-70"
            )}
          >
            {isInLibrary 
              ? <><Check size={20} /> Saved to Library</>
              : isAdding 
                ? "Saving..."
                : <><Plus size={20} /> Add to Library</>
            }
          </button>
        </div>

        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            {details.title}
          </h1>
          
          <div className="flex flex-wrap gap-4 mb-6 text-sm">
            <span className="bg-slate-800/70 px-3 py-1.5 rounded-lg flex items-center gap-2 text-yellow-400">
              <Star size={16} fill="currentColor" /> <span className="font-bold text-lg">{details.score}</span>
            </span>
            <span className="bg-slate-800/70 px-3 py-1.5 rounded-lg flex items-center gap-2 text-slate-300">
              <Users size={16} /> {details.scored_by?.toLocaleString()} Users
            </span>
            <span className="bg-slate-800/70 px-3 py-1.5 rounded-lg flex items-center gap-2 text-slate-300">
              <Calendar size={16} /> {details.year || "Unknown Year"}
            </span>
            <span className="bg-slate-800/70 px-3 py-1.5 rounded-lg text-indigo-300 font-semibold">
              {details.status}
            </span>
          </div>

          <div className="flex gap-6 border-b border-slate-800 mb-6">
            {["overview", "chars", "recs"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={cn(
                  "pb-3 text-sm font-bold uppercase tracking-wider relative",
                  activeTab === tab ? "text-indigo-400" : "text-slate-500 hover:text-slate-300"
                )}
              >
                {tab === "overview" ? "Overview" : tab === "chars" ? "Characters" : "Similar"}
                {activeTab === tab && (
                  <motion.div layoutId="tab-line" className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-400" />
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[300px]">
            
            {activeTab === "overview" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 className="text-xl font-bold mb-2 text-slate-200">Synopsis</h3>
                <p className="text-slate-400 leading-relaxed mb-6 whitespace-pre-line">
                  {details.synopsis}
                </p>

                <div className="flex flex-wrap gap-2">
                  {details.genres.map(g => (
                    <span key={g.name} className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300 border border-slate-700">
                      {g.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "chars" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {characters.slice(0, 12).map(char => (
                  <div 
                    key={char.character.mal_id} 
                    onClick={() => handleCharacterClick(char.character.mal_id)}
                    className="flex items-center gap-3 bg-slate-800/40 p-3 rounded-xl border border-slate-700/50 cursor-pointer hover:bg-slate-800 transition group"
                  >
                    <img 
                      src={char.character.images.jpg.image_url}
                      alt={char.character.name}
                      className="w-14 h-14 rounded-lg object-cover group-hover:scale-105 transition-transform"
                    />
                    <div>
                      <h4 className="font-bold text-slate-200 group-hover:text-indigo-400 transition-colors">{char.character.name}</h4>
                      <p className="text-xs text-slate-400">{char.role} • {char.favorites} favs</p>
                    </div>
                  </div>
                ))}
                {characters.length === 0 && <p className="text-slate-500">No character info available.</p>}
              </motion.div>
            )}

            {activeTab === "recs" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {recommendations.slice(0, 8).map(rec => (
                  <div key={rec.entry.mal_id} className="group cursor-pointer" onClick={() => window.open(`https://myanimelist.net/${type}/${rec.entry.mal_id}`, "_blank")}>
                    <div className="aspect-[2/3] rounded-xl overflow-hidden mb-2 relative">
                      <img src={rec.entry.images.jpg.image_url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={rec.entry.title} />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                    </div>
                    <h4 className="text-sm font-medium text-slate-300 group-hover:text-white line-clamp-1">
                      {rec.entry.title}
                    </h4>
                  </div>
                ))}
                {recommendations.length === 0 && <p className="text-slate-500">No recommendations available.</p>}
              </motion.div>
            )}

          </div>
        </div>
      </div>

      <CharacterModal 
        isOpen={!!selectedCharId} 
        onClose={() => setSelectedCharId(null)}
        data={charDetail}
        isLoading={isCharLoading}
      />
    </motion.div>
  );
};