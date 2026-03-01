import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthView } from './views/AuthView'; 
import { LogOut } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { HomeView } from './views/HomeView';
import { SearchView } from './views/SearchView';
import { DetailsView } from './views/DetailsView';
import { LibraryView } from './views/LibraryView';
import { RecommendView } from './views/RecommendView';

import { MediaType, BaseItem, LibraryItem } from './types';
import { API_BASE, LOCAL_STORAGE_KEY } from './utils';

export default function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [username, setUsername] = useState<string | null>(localStorage.getItem('username'));
  
  const [view, setView] = useState('home');
  const [lastView, setLastView] = useState('home');

  const [activeDetail, setActiveDetail] = useState<{id: number, type: MediaType} | null>(null);
  const [library, setLibrary] = useState<LibraryItem[]>([]);
  const [dbStatus, setDbStatus] = useState<'connected' | 'disconnected'>('disconnected');

  const handleLogin = (newToken: string, newUsername: string) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('username', newUsername);
    setToken(newToken);
    setUsername(newUsername);
    fetchLibrary(newToken); 
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setToken(null);
    setUsername(null);
    setLibrary([]);
    setView('home');
  };

  const fetchLibrary = async (currentToken = token) => {
    if (!currentToken) return; 

    try {
      const res = await fetch(`${API_BASE}/api/library`, {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (res.status === 401) { handleLogout(); return; }
      
      if (!res.ok) throw new Error('Failed');
      const data = await res.json();
      setLibrary(data);
      setDbStatus('connected');
    } catch (err) {
      console.warn("Offline or Error", err);
      setDbStatus('disconnected');
    }
  };

  useEffect(() => {
    fetchLibrary();
  }, []);

  const syncLocal = (items: LibraryItem[]) => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  };

  const addToLibrary = async (item: BaseItem) => {

    const newItem: LibraryItem = { ...item, notes: '', addedAt: Date.now(), userStatus: 'planning' };
    
    const updatedLibrary = [newItem, ...library];
    setLibrary(updatedLibrary);

    if (dbStatus === 'connected') {
      try {
        await fetch(`${API_BASE}/api/library`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
          },
          body: JSON.stringify(newItem)
        });
      } catch (err) {
        console.error("Failed to save to DB, falling back to local", err);
        setDbStatus('disconnected');
        syncLocal(updatedLibrary);
      }
    } else {
      syncLocal(updatedLibrary);
    }
  };

  const removeFromLibrary = async (id: number) => {
    const updatedLibrary = library.filter(i => i.mal_id !== id);
    setLibrary(updatedLibrary);

    if (dbStatus === 'connected') {
      try {
        await fetch(`${API_BASE}/api/library/${id}`, { 
            method: 'DELETE',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            }
        });
      } catch (err) {
        console.error("Failed to delete from DB", err);
        setDbStatus('disconnected');
        syncLocal(updatedLibrary);
      }
    } else {
      syncLocal(updatedLibrary);
    }
  };

  const updateNote = async (id: number, note: string) => {
    const updatedLibrary = library.map(i => i.mal_id === id ? { ...i, notes: note } : i);
    setLibrary(updatedLibrary);

    if (dbStatus === 'connected') {
      try {
        await fetch(`${API_BASE}/api/library/${id}`, {
          method: 'PUT',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ notes: note })
        });
      } catch (err) {
        console.error("Failed to update note in DB", err);
        setDbStatus('disconnected');
        syncLocal(updatedLibrary);
      }
    } else {
      syncLocal(updatedLibrary);
    }
  };

  const handleOpenDetails = (id: number, type: MediaType) => {
    setLastView(view);
    setActiveDetail({ id, type });
    setView('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setActiveDetail(null);
    setView(lastView);
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-[#020617] text-slate-200 font-sans">
        <div className="fixed top-[-20%] left-[20%] w-[600px] h-[600px] bg-rose-900/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        <AuthView onLoginSuccess={handleLogin} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-rose-500/30">
      <Sidebar 
        activeView={view} 
        setView={(v) => { setView(v); setActiveDetail(null); }} 
        dbStatus={dbStatus}
      >
         <div className="fixed bottom-4 left-4 z-50 lg:w-56">
            <div className="flex items-center justify-between bg-slate-800/80 p-3 rounded-xl border border-rose-500/20 backdrop-blur-md">
                <span className="text-sm font-bold text-rose-200 truncate max-w-[100px]">{username}</span>
                <button 
                  onClick={handleLogout} 
                  className="text-slate-400 hover:text-white transition-colors"
                  title="Logout"
                >
                    <LogOut size={16} />
                </button>
            </div>
         </div>
      </Sidebar>
      
      <main className="lg:ml-64 p-6 md:p-8 min-h-screen relative">
        <div className="fixed top-[-20%] left-[20%] w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none -z-10" />
        
        <div style={{ display: view === 'search' ? 'block' : 'none' }}>
           <SearchView onOpenDetails={handleOpenDetails} />
        </div>

        <AnimatePresence mode="wait">
          {view === 'details' && activeDetail ? (
            <motion.div key="details" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <DetailsView 
                id={activeDetail.id} 
                type={activeDetail.type} 
                onBack={handleBack}
                library={library}
                addToLibrary={addToLibrary}
              />
            </motion.div>
          
          ) : view === 'library' ? (
            <motion.div key="library" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <LibraryView 
                library={library} 
                onRemove={removeFromLibrary}
                onUpdateNote={updateNote}
                dbStatus={dbStatus}
              />
            </motion.div>
          
          ) : view === 'recommend' ? (

            <motion.div key="recommend">
              <RecommendView />
            </motion.div>
          ) : view === 'home' ? (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <HomeView onOpenDetails={handleOpenDetails} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>
    </div>
  );
}