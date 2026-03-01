
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { BaseItem } from '../types';

interface MediaCardProps {
  item: BaseItem;
  onClick: () => void;
  rank?: number;
}

export const MediaCard = ({ item, onClick, rank }: MediaCardProps) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    whileHover={{ y: -8, scale: 1.02 }}
    onClick={onClick}
    className="group relative aspect-[2/3] rounded-2xl overflow-hidden cursor-pointer bg-slate-800 shadow-xl shadow-black/20 border border-slate-700/50"
  >
    <img 
      src={item.images.jpg.large_image_url} 
      alt={item.title} 
      loading="lazy"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    />
    
    {/* Overlay Gradient */}
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

    {/* Rank Badge */}
    {rank && (
      <div className="absolute top-3 left-3 w-8 h-8 bg-yellow-500 text-black font-bold flex items-center justify-center rounded-lg shadow-lg z-10">
        #{rank}
      </div>
    )}

    {/* Score Badge */}
    <div className="absolute top-3 right-3 bg-slate-900/70 backdrop-blur-md border border-white/5 px-2 py-1 rounded-lg flex items-center gap-1 text-yellow-400 text-xs font-bold">
      <Star className="w-3 h-3 fill-current" />
      {item.score || 'N/A'}
    </div>

    {/* Info */}
    <div className="absolute bottom-0 left-0 w-full p-4 z-10">
      <h3 className="text-white font-bold line-clamp-2 leading-tight mb-1 group-hover:text-indigo-400 transition-colors">
        {item.title}
      </h3>
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>{item.year || 'Unknown'}</span>
        <span className="uppercase tracking-wider font-semibold opacity-75">{item.type}</span>
      </div>
    </div>
  </motion.div>
);
