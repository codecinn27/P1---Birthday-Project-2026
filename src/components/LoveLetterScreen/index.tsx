import { motion } from 'motion/react';
import { ArrowLeft, MoreVertical, Heart, Sparkles, PartyPopper } from 'lucide-react';
import styles from './index.module.scss';
import profileImage from '../../assets/P3_1.jpg';

interface LoveLetterScreenProps {
  onBack: () => void;
  onCelebrate: () => void;
}

export default function LoveLetterScreen({ onBack, onCelebrate }: LoveLetterScreenProps) {
  return (
    <div
      className={styles.screen}
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1200')" }}
    >
      <div className={styles.overlay}></div>

      <header className={styles.header}>
        <button onClick={onBack} className={styles.iconButton}>
          <ArrowLeft size={20} />
        </button>
      </header>

      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className={styles.card}>
        <div className={styles.profileWrap}>
          <img
            src={profileImage}
            alt="Profile"
            className={styles.profileImage}
          />
        </div>

        <h2 className={styles.title}>江巧娜,</h2>
        <div className={styles.separator}></div>

        <div className={styles.letterScroll}>
          <p className={styles.letterText}>
            "两年了？真的很酷。
            我爱你，谢谢你成为我最好的朋友。"
            <br/>
            <br/>
  
            对不起，我知道我有时候真的很欠打 😅
            但今天先不生气了，我们放下一切，好好玩、好好笑、好好享受当下。
            <br />
            <br />
            生日快乐，我的女孩 ❤️
          </p>
        </div>

        <div className={styles.signatureWrap}>
          <Heart size={32} className={styles.signatureHeart} fill="currentColor" />
          <p className={styles.signatureText}>永远属于你</p>
        </div>

        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={onCelebrate} className={styles.actionButton}>
          <PartyPopper size={20} />
          <span className={styles.actionButtonLabel}>生日快乐，我的爱人</span>
          <Sparkles size={20} className={styles.actionButtonSparkles} />
        </motion.button>
      </motion.div>

      <div className={styles.particlesLayer}>
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: [0, 0.5, 0],
              y: -100,
              x: Math.sin(i) * 50,
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className={styles.particle}
            style={{
              left: `${10 + Math.random() * 80}%`,
              bottom: '10%',
            }}
          >
            <Heart size={12 + Math.random() * 12} fill="currentColor" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
