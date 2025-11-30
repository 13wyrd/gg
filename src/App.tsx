import { motion } from 'motion/react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import stickerImage from 'figma:asset/3aac59e151c898cfc41aad717c07d7db161edd12.png';
import { getDestination } from './utils/link';

export default function App() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative">
      {/* Animated background glow effects */}
      <div className="fixed inset-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-600 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-12 text-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl text-pink-300 mb-4">
          </h1>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mb-6 flex justify-center items-center"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            <ImageWithFallback
              src={stickerImage}
              alt="Private Zone"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </motion.div>

        {/* Welcome text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mb-6"
        >
          <p className="text-lg md:text-xl text-pink-100/90 leading-relaxed max-w-xl mx-auto">
            If you want to continue, just click the button below — it's about to get even hotter 🔥
          </p>
        </motion.div>

        {/* Animated Arrows Above Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex justify-center items-center gap-3 mb-6"
        >
          <motion.div
            animate={{ 
              y: [0, 8, 0]
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-3xl md:text-4xl drop-shadow-[0_0_15px_rgba(236,72,153,0.9)]"
          >
            👇
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, 8, 0]
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2
            }}
            className="text-3xl md:text-4xl drop-shadow-[0_0_15px_rgba(236,72,153,0.9)]"
          >
            👇
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, 8, 0]
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4
            }}
            className="text-3xl md:text-4xl drop-shadow-[0_0_15px_rgba(236,72,153,0.9)]"
          >
            👇
          </motion.div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="relative inline-block"
        >
          {/* Pulsing Glow Behind Button */}
          <motion.div
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.4, 0.7, 0.4]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 -z-10 bg-pink-500 rounded-full blur-2xl"
          />

          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 60px rgba(236,72,153,1)"
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              window.location.href = getDestination();
            }}
            className="px-10 py-4 md:px-14 md:py-5 text-lg md:text-xl bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-full shadow-[0_0_35px_rgba(236,72,153,0.7)] hover:shadow-[0_0_60px_rgba(236,72,153,1)] transition-all duration-300 border border-pink-400/40 cursor-pointer"
          >
            Join the Private Channel 💗
          </motion.button>
        </motion.div>

        {/* Age disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-12"
        >
          <p className="text-sm text-pink-300/60">
            🔞 18+ only • Private & Discreet
          </p>
        </motion.div>

        {/* Subtle decorative elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1.5 }}
          className="mt-16 flex justify-center gap-8 text-2xl opacity-60"
        >
          <span className="inline-block animate-pulse" style={{ animationDelay: '0s' }}>💗</span>
          <span className="inline-block animate-pulse" style={{ animationDelay: '0.5s' }}>🔥</span>
          <span className="inline-block animate-pulse" style={{ animationDelay: '1s' }}>💗</span>
        </motion.div>
      </div>

      {/* Subtle vignette effect */}
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-black/60" />
    </div>
  );
}
