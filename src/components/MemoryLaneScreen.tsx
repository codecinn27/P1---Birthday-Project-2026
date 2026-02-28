import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Heart } from 'lucide-react';
import { MEMORIES } from '../constants';

interface MemoryLaneScreenProps {
  onBack: () => void;
  onNext: () => void;
}

export default function MemoryLaneScreen({ onBack, onNext }: MemoryLaneScreenProps) {
  const [activeMemoryId, setActiveMemoryId] = useState<number | null>(null);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#fdfaf6] overflow-hidden">
      <header className="flex items-center p-6 justify-between w-full z-10">
        <button 
          onClick={onBack}
          className="flex items-center justify-center rounded-full size-10 bg-white shadow-sm text-slate-600"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-primary text-sm font-bold tracking-[0.2em] uppercase font-display">
          回忆录
        </h2>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 flex flex-col items-center py-8 px-4 relative z-10">
        <div className="text-center mb-10 relative">
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -left-8 top-0 text-primary/20"
          >
            <Heart size={32} fill="currentColor" />
          </motion.div>
          <h2 className="text-gold font-serif italic text-3xl md:text-4xl mb-4">
            我们的美好时刻
          </h2>
          <p className="text-slate-500 font-display italic text-sm tracking-wide">
            滑动翻阅，重温我们一起走过的时光
          </p>
        </div>

        <div className="w-full overflow-x-auto flex gap-6 px-4 pb-12 scrollbar-hide snap-x snap-mandatory">
          {MEMORIES.map((memory, index) => (
            <motion.div 
              key={memory.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0 w-[85%] md:w-80 snap-center cursor-pointer"
              onClick={() => setActiveMemoryId(activeMemoryId === memory.id ? null : memory.id)}
            >
              <motion.div 
                className="bg-white p-4 shadow-xl transform rotate-[-2deg]"
                animate={activeMemoryId === memory.id ? memory.animation : { rotate: -2, scale: 1, x: 0, y: 0, rotateY: 0, rotateZ: 0 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
              >
                <div className="aspect-[4/5] overflow-hidden mb-4">
                  <img 
                    src={memory.image} 
                    alt={memory.title}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center py-2">
                  <h3 className="font-serif italic text-xl text-slate-800 mb-1">{memory.title}</h3>
                  <p className="text-[10px] tracking-[0.2em] text-slate-400 uppercase">{memory.date}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <div className="mt-auto flex flex-col items-center gap-8 pb-8">
          <div className="flex gap-2">
            {[1, 2, 3].map(i => (
              <Heart key={i} size={16} className="text-primary" fill="currentColor" />
            ))}
          </div>
          
          <p className="text-slate-700 font-display text-center max-w-xs leading-relaxed px-4">
            和你在一起的每一刻，都是我珍藏在心里。生日快乐，我的爱人。
          </p>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="bg-primary text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider text-sm shadow-lg"
          >
            继续阅读你的专属信件
          </motion.button>
        </div>
      </main>

      {/* Decorative Background Hearts */}
      <div className="absolute top-1/2 left-10 text-primary/5 -z-10">
        <Heart size={120} fill="currentColor" />
      </div>
      <div className="absolute bottom-20 right-10 text-gold/10 -z-10">
        <Heart size={80} fill="currentColor" />
      </div>
    </div>
  );
}
