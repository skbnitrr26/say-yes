import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

// Assets
import bearHug from './assets/hug.gif'; 
import romanticMusic from './assets/romantic.mp3';

const App = () => {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const audioRef = useRef(null);

  // Function to handle Teddy's Eye Performance
  const getTeddyExpression = () => {
    if (yesPressed) return "🥰"; // Heart eyes on Yes
    if (noCount === 0) return "🧸"; // Start
    if (noCount === 1) return "😊"; // Shy
    if (noCount === 2) return "🤨"; // Suspicious
    if (noCount === 3) return "🥺"; // Sad
    if (noCount === 4) return "🫣"; // Peeking through fingers (Close/Open eyes)
    return "🙈"; // Eyes closed tight (Shame/Sadness)
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    document.title = yesPressed ? "Yayy... I Love You Too! ❤️" : "Do you love me? 🧸";
  }, [yesPressed]);

  const handleYesClick = () => {
    setYesPressed(true);
    if (audioRef.current) audioRef.current.play();

    const heart = confetti.shapeFromPath({ 
      path: 'M167 72c19,-38 37,-56 75,-56c42,0 76,33 76,75c0,76 -76,151 -151,227c-75,-76 -151,-151 -151,-227c0,-42 33,-75 75,-75c38,0 57,18 76,56z' 
    });

    confetti({
      shapes: [heart],
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ff758f', '#c9184a'],
      scalar: 2
    });
  };

  const moveNoButton = () => {
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 100);
    setNoButtonPos({ x: Math.max(20, Math.min(x, window.innerWidth - 170)), y: Math.max(20, Math.min(y, window.innerHeight - 120)) });
    setNoCount(noCount + 1);
  };

  const phrases = ["No", "Are you sure?", "Really sure??", "Soch lo ek baar...", "Last chance! 🌹", "Click Yes now! ❤️"];
  const yesButtonSize = noCount * 15 + 20;

  const letterText = "You make my world brighter every single day. I'm so happy you said yes! Here's to many more memories together. Love always. ❤️";
  const sentenceVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };
  const letterVariants = {
    hidden: { opacity: 0, display: "none" },
    visible: { opacity: 1, display: "inline" }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full px-4 overflow-x-hidden relative bg-[#fff5f7] cursor-default">
      <audio ref={audioRef} src={romanticMusic} loop />

      <motion.div 
        className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-50 text-pink-500 opacity-60 flex"
        animate={{ x: mousePos.x - 10, y: mousePos.y - 10, scale: [1, 1.5, 1], rotate: [0, 45, 0] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
      >
        ✨
      </motion.div>

      <div className="fixed inset-0 -z-10 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div key={i} initial={{ y: "110vh", x: Math.random() * 100 + "vw" }} animate={{ y: "-10vh", opacity: [0, 0.4, 0] }} transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, ease: "linear" }} className="absolute text-pink-200 text-3xl">❤️</motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {yesPressed ? (
          <motion.div 
            key="yes" 
            initial={{ scale: 0.8, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="glass-card p-6 md:p-10 rounded-[30px] md:rounded-[40px] flex flex-col items-center text-center w-full max-w-[90vw] md:max-w-lg mx-auto shadow-2xl"
          >
            {/* Success Teddy Expression */}
            <div className="text-6xl mb-4">{getTeddyExpression()}</div>
            <img 
              src={bearHug} 
              alt="Hug" 
              className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 mb-6 rounded-2xl shadow-xl border-4 border-white object-cover" 
            />
            
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-pink-600 mb-4 md:mb-6 drop-shadow-sm leading-tight italic">
              Hayeee! I Love You Too, Pagli! ✨❤️
            </h1>
            
            {!showLetter ? (
              <button 
                onClick={() => setShowLetter(true)}
                className="mt-2 px-6 py-2 md:px-8 md:py-3 bg-pink-500 text-white rounded-full font-bold shadow-lg hover:scale-105 active:scale-95 transition-all text-sm md:text-base"
              >
                Open My Message 💌
              </button>
            ) : (
              <motion.div 
                initial={{ rotate: -2, scale: 0.9, opacity: 0 }} 
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                className="mt-4 p-4 md:p-6 bg-white/60 rounded-xl shadow-inner border-l-4 md:border-l-8 border-pink-100 text-left w-full"
                style={{ fontFamily: "'Caveat', cursive", fontSize: 'clamp(1.1rem, 4vw, 1.6rem)' }}
              >
                <div className="text-2xl mb-2 text-center">💌</div>
                <motion.p variants={sentenceVariants} initial="hidden" animate="visible" className="text-gray-800 leading-snug">
                  {letterText.split("").map((char, index) => (
                    <motion.span key={index} variants={letterVariants}>{char}</motion.span>
                  ))}
                </motion.p>
              </motion.div>
            )}
            <p className="mt-6 md:mt-8 text-gray-400 text-[10px] md:text-xs italic tracking-widest uppercase">~ Sirf Tumhara... ❤️</p>
          </motion.div>
        ) : (
          <motion.div key="question" exit={{ opacity: 0 }} className="flex flex-col items-center w-full max-w-[95vw]">
            
            {/* Interactive Teddy Animation Section */}
            <motion.div 
              key={noCount} // Key triggers animation on every count change
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-7xl md:text-9xl mb-6"
            >
              {getTeddyExpression()}
            </motion.div>

            <h1 className="text-3xl md:text-6xl font-bold mb-8 text-gray-800 text-center leading-tight">Do you love me?</h1>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 w-full">
              <button
                className="bg-green-500 text-white font-bold rounded-2xl shadow-xl z-10 transition-transform active:scale-90 max-w-[85vw] wrap-break-word"
                style={{ 
                  fontSize: `${Math.min(yesButtonSize, 80)}px`, 
                  padding: `${Math.min(yesButtonSize/2.5, 40)}px ${Math.min(yesButtonSize, 60)}px` 
                }}
                onClick={handleYesClick}
              >Yes</button>

              <motion.button
                onClick={moveNoButton}
                onMouseEnter={noCount >= 6 ? moveNoButton : null}
                whileHover={{ x: [0, -10, 10, -10, 10, 0], transition: { duration: 0.2 } }}
                style={noCount >= 6 ? { position: 'fixed', left: noButtonPos.x, top: noButtonPos.y } : {}}
                className="bg-red-500 text-white font-bold py-3 px-8 rounded-2xl shadow-lg text-lg md:text-xl z-20 whitespace-nowrap"
              >
                {noCount === 0 ? "No" : phrases[Math.min(noCount, phrases.length - 1)]}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
