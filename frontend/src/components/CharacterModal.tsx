import React from 'react';
import { X, Heart, Mic, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CharacterModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
  isLoading: boolean;
}

export const CharacterModal = ({ isOpen, onClose, data, isLoading }: CharacterModalProps) => {
  const japaneseVA = data?.voices?.find((v: any) => v.language === "Japanese");

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };
  
  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", damping: 25, stiffness: 300 } },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
        >
          <motion.div
            variants={modalVariants}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0f172a] w-full max-w-4xl max-h-[85vh] rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row relative"
          >
            {/* 关闭按钮 */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-rose-600/80 rounded-full text-white transition-colors backdrop-blur-md group"
            >
              <X size={20} className="group-hover:scale-90 transition-transform" />
            </button>

            {isLoading || !data ? (
              // Loading State
              <div className="w-full h-[50vh] flex flex-col items-center justify-center gap-4 text-slate-400">
                <div className="w-10 h-10 border-2 border-rose-500/50 border-t-rose-500 rounded-full animate-spin" />
                <p className="animate-pulse">Syncing Character Data...</p>
              </div>
            ) : (
              <>
                {/* === 左侧：角色档案卡 === */}
                <div className="w-full md:w-[340px] bg-[#0a0f1d] flex flex-col shrink-0 md:border-r border-white/5 relative">
                  
                  {/* 1. 图片区域 (上半部分) */}
                  <div className="relative h-[45vh] md:h-[55%] w-full shrink-0 overflow-hidden bg-slate-900">
                    {data.images?.jpg?.image_url ? (
                        <img 
                          src={data.images.jpg.image_url} 
                          alt={data.name} 
                          className="w-full h-full object-cover object-top opacity-95"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-600">
                            <User size={64} />
                        </div>
                    )}
                    {/* 底部渐变，让衔接更自然 */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-transparent to-transparent opacity-80" />
                  </div>

                  {/* 2. 信息卡片区域 (下半部分，稍微向上重叠) */}
                  <div className="flex-1 relative -mt-12 p-6 flex flex-col justify-end z-10">
                     {/* 名字模块 */}
                    <div className="mb-6">
                        <h2 className="text-3xl font-black text-white leading-tight tracking-tight drop-shadow-sm">{data.name}</h2>
                        {data.name_kanji && (
                            <p className="text-xl text-rose-400/90 font-serif mt-1">{data.name_kanji}</p>
                        )}
                    </div>
                    
                    {/* 数据栏容器 */}
                    <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm border border-white/10 space-y-4">
                        {/* 收藏数 */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-rose-300/80 text-sm uppercase tracking-wider font-medium">
                                <Heart className="fill-rose-600 text-rose-600" size={16} /> Favorites
                            </div>
                            <span className="font-bold text-lg text-white">{data.favorites?.toLocaleString() || 0}</span>
                        </div>

                        {/* 声优 (如果有) */}
                        {japaneseVA && (
                            <div className="pt-3 border-t border-white/10">
                                <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wider font-medium mb-3">
                                    <Mic size={14} /> Voice Actor (JP)
                                </div>
                                <div className="flex items-center gap-3 group cursor-default">
                                    <img 
                                        src={japaneseVA.person.images.jpg.image_url} 
                                        className="w-11 h-11 rounded-full object-cover border-2 border-slate-700 group-hover:border-rose-500/50 transition-colors"
                                        alt={japaneseVA.person.name}
                                    />
                                    <div>
                                        <p className="text-white font-bold leading-tight group-hover:text-rose-300 transition-colors">{japaneseVA.person.name}</p>
                                        <p className="text-xs text-slate-500 mt-0.5">Japanese</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                  </div>
                </div>

                {/* === 右侧：详细介绍区 === */}
                <div className="flex-1 flex flex-col h-full bg-[#0f172a] relative">
                  {/* 顶部装饰条 */}
                  <div className="h-1 w-full bg-gradient-to-r from-rose-500/50 to-transparent shrink-0" />

                  <div className="flex-1 p-6 md:p-8 overflow-y-auto custom-scrollbar">
                    {/* 别名 */}
                    {data.nicknames && data.nicknames.length > 0 && (
                        <div className="mb-8">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <span className="w-4 h-px bg-slate-700"></span> Also Known As
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {data.nicknames.map((nick: string, idx: number) => (
                                    <span key={idx} className="px-2.5 py-1 bg-slate-800/80 rounded-md text-xs text-slate-300 border border-slate-700/80">
                                        {nick}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* 介绍正文 */}
                    <div className="prose prose-invert prose-rose max-w-none prose-p:text-slate-300 prose-p:leading-relaxed prose-headings:text-rose-400">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2 uppercase tracking-wider">
                           About Character
                        </h3>
                        <div className="whitespace-pre-line text-sm md:text-base">
                            {data.about 
                                ? data.about 
                                : <div className="flex flex-col items-center justify-center py-10 text-slate-500 gap-2 italic bg-slate-900/50 rounded-xl border border-dashed border-slate-800">
                                    <User size={32} className="opacity-50" />
                                    No biography information available.
                                  </div>
                            }
                        </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};