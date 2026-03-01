
import React, { useState } from 'react';
import { Library, Heart, AlertCircle, Trash2, Edit3, Save } from 'lucide-react';
import { motion } from 'framer-motion';
import { LibraryItem } from '../types';

interface LibraryViewProps { 
  library: LibraryItem[];
  onRemove: (id: number) => void;
  onUpdateNote: (id: number, note: string) => void;
  dbStatus: 'connected' | 'disconnected';
}

export const LibraryView = ({ 
  library, 
  onRemove,
  onUpdateNote,
  dbStatus
}: LibraryViewProps) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [noteText, setNoteText] = useState('');

  const startEdit = (item: LibraryItem) => {
    setEditingId(item.mal_id);
    setNoteText(item.notes || '');
  };

  const saveNote = async (id: number) => {
    await onUpdateNote(id, noteText);
    setEditingId(null);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Library className="text-indigo-400" /> My Collection
      </h2>
      
      {library.length === 0 ? (
        <div className="bg-slate-800/30 border border-slate-800 rounded-3xl p-12 text-center">
          <Heart className="w-20 h-20 mx-auto mb-6 text-slate-700" />
          <h3 className="text-xl font-bold text-slate-400 mb-2">Your library is empty</h3>
          <p className="text-slate-500">Search for titles and add them here to track your progress.</p>
          {dbStatus === 'disconnected' && (
            <div className="mt-8 p-4 bg-amber-900/20 rounded-xl inline-block border border-amber-500/20">
               <p className="text-sm text-amber-400 flex items-center gap-2">
                 <AlertCircle size={16}/> 
                 Backend disconnected. Saving to local storage.
               </p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-4">
          {library.map((item) => (
            <motion.div 
              layout
              key={item.mal_id} 
              className="bg-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-6 border border-slate-700 hover:border-indigo-500/30 transition-colors"
            >
              <img 
                src={item.images.jpg.large_image_url} 
                alt={item.title} 
                className="w-24 h-36 md:w-32 md:h-48 object-cover rounded-xl flex-shrink-0 shadow-lg" 
              />
              
              <div className="flex-grow flex flex-col">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                    <span className="text-xs font-bold px-2 py-1 rounded bg-slate-700 text-slate-300 uppercase tracking-wider">{item.type}</span>
                  </div>
                  <button onClick={() => onRemove(item.mal_id)} className="text-slate-500 hover:text-red-400 p-2 transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>

                {/* Notes Section */}
                <div className="mt-4 bg-slate-900/50 rounded-xl p-3 border border-slate-800 flex-grow">
                   <div className="flex items-center justify-between mb-2">
                     <span className="text-xs font-bold text-indigo-400 flex items-center gap-1"><Edit3 size={12}/> PERSONAL NOTES</span>
                     {editingId !== item.mal_id && (
                       <button onClick={() => startEdit(item)} className="text-xs text-slate-500 hover:text-white">Edit</button>
                     )}
                   </div>
                   
                   {editingId === item.mal_id ? (
                     <div className="flex gap-2">
                       <input 
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        className="bg-slate-800 text-white text-sm w-full rounded px-2 py-1 outline-none border border-indigo-500"
                        autoFocus
                       />
                       <button onClick={() => saveNote(item.mal_id)} className="bg-indigo-600 p-1.5 rounded text-white hover:bg-indigo-500"><Save size={16}/></button>
                     </div>
                   ) : (
                     <p className="text-sm text-slate-400 italic">
                       {item.notes || "No notes added yet..."}
                     </p>
                   )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};