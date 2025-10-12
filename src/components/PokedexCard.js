"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Noto_Sans_KR } from 'next/font/google';

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export default function PokedexCard({ text, backContent, showButton, linkUrl }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <motion.div
      className="w-80 h-96 [perspective:1000px]"
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <motion.div
        className="relative w-full h-full [transform-style:preserve-3d]"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Front of the card */}
        <div className="absolute w-full h-full [backface-visibility:hidden] rounded-lg shadow-lg bg-gray-800/40 backdrop-blur-sm">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-gv text-white text-5xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">{text}</span>
          </div>
        </div>

        {/* Back of the card */}
        <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-lg shadow-lg bg-gray-900 flex flex-col items-center justify-center p-6">
          {backContent && (
            <>
              <div className="flex-1 flex items-center justify-center">
                <span className={`${notoSansKr.className} text-white text-5xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] font-bold`}>{backContent}</span>
              </div>
              {showButton && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(linkUrl, '_blank');
                  }}
                  className="px-8 py-2 text-white text-sm font-light tracking-widest border border-white/30 rounded-full hover:bg-white/10 transition-all duration-300"
                >
                  이동하기
                </button>
              )}
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
