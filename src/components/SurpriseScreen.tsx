import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Gift } from 'lucide-react';
import frontImage from '../assets/P1_1.jpg';
import backImage from '../assets/P1_2.jpg';


interface SurpriseScreenProps {
  onUnwrap: () => void;
}

export default function SurpriseScreen({ onUnwrap }: SurpriseScreenProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-gradient-to-br from-blush via-white to-primary/10 overflow-hidden">
      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-20 left-10 text-primary/20"
      >
        <Heart size={64} fill="currentColor" />
      </motion.div>
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-40 right-12 text-primary/10"
      >
        <Sparkles size={96} />
      </motion.div>

      <header className="flex items-center p-6 justify-between w-full z-10">
        <div className="text-primary flex size-10 items-center justify-center">
          <Sparkles size={28} />
        </div>
        <h2 className="text-slate-900 text-lg font-bold tracking-tight flex-1 text-center font-display">
          给特别的你
        </h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex items-center justify-center rounded-full size-10 bg-primary/10 text-primary">
            <Heart size={20} fill="currentColor" />
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <p className="text-primary font-bold tracking-[0.2em] uppercase text-3xl mb-4">生日快乐</p>
          <h1 className="text-slate-900 font-serif italic text-xl md:text-6xl font-bold leading-tight mb-2">
            准备了一个惊喜给你...
          </h1>
          <div className="h-1 w-24 bg-gold mx-auto rounded-full mt-4"></div>
        </motion.div>

        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="relative w-full max-w-md aspect-square flex items-center justify-center perspective-1000 cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full scale-75"></div>
          
          <motion.div
            className="relative w-72 h-72 md:w-96 md:h-96 preserve-3d"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
          >
            {/* Front Side */}
            <div 
              className="absolute inset-0 backface-hidden bg-cover bg-center rounded-3xl shadow-2xl border-8 border-white/50 overflow-hidden transform group"
              style={{ backgroundImage: `url(${frontImage})` }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <Gift size={64} className="text-white" />
              </div>
            </div>

            {/* Back Side */}
            <div 
              className="absolute inset-0 backface-hidden bg-cover bg-center rounded-3xl shadow-2xl border-8 border-white/50 overflow-hidden transform rotateY-180"
              style={{ backgroundImage: `url(${backImage})` }}
            >

              <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <Sparkles size={64} className="text-white" />
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-12 flex flex-col items-center gap-6">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onUnwrap}
            className="group relative flex items-center justify-center overflow-hidden rounded-full px-10 py-5 bg-primary text-white gap-4 shadow-[0_0_30px_rgba(168,11,26,0.5)] transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <Gift size={24} />
            <span className="text-lg font-bold tracking-wider uppercase">拆开你的礼物吧</span>
          </motion.button>
          
          <p className="text-slate-500 font-serif italic text-lg max-w-xs text-center leading-relaxed">
            "和你在一起的每一刻都是礼物，但今天，我为你准备了一份特别的惊喜。"
          </p>
        </div>
      </main>
    </div>
  );
}
