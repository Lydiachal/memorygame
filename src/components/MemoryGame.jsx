import { useState, useEffect, useRef } from "react";

import icon1 from "../assets/icons/1.png";
import icon2 from "../assets/icons/2.png";
import icon3 from "../assets/icons/3.png";
import icon4 from "../assets/icons/4.png";
import icon5 from "../assets/icons/5.png";
import icon6 from "../assets/icons/6.png";
import icon7 from "../assets/icons/7.png";
import icon8 from "../assets/icons/8.png";

import icon9 from "../assets/icons/9.png";
import icon10 from "../assets/icons/10.png";
import icon11 from "../assets/icons/11.png";
import icon12 from "../assets/icons/12.png";
import icon13 from "../assets/icons/13.png";
import icon14 from "../assets/icons/14.png";
import icon15 from "../assets/icons/15.png";
import icon16 from "../assets/icons/16.png";
import icon17 from "../assets/icons/17.png";
import icon18 from "../assets/icons/18.png";
import icon19 from "../assets/icons/19.png";
import icon20 from "../assets/icons/20.png";
import icon21 from "../assets/icons/21.png";
import icon22 from "../assets/icons/22.png";
import icon23 from "../assets/icons/23.png";
import icon24 from "../assets/icons/24.png";
import icon25 from "../assets/icons/25.png";
import icon26 from "../assets/icons/26.png";
import icon27 from "../assets/icons/27.png";
import icon28 from "../assets/icons/28.png";
import icon29 from "../assets/icons/29.png";
import icon30 from "../assets/icons/30.png";
import icon31 from "../assets/icons/31.png";
import icon32 from "../assets/icons/32.png";
import icon33 from "../assets/icons/33.png";
import icon34 from "../assets/icons/34.png";
import icon35 from "../assets/icons/35.png";
import icon36 from "../assets/icons/36.png";
import icon37 from "../assets/icons/37.png";
import icon38 from "../assets/icons/38.png";
import icon39 from "../assets/icons/39.png";
import icon40 from "../assets/icons/40.png";
import icon41 from "../assets/icons/41.png";
import icon42 from "../assets/icons/42.png";
import icon43 from "../assets/icons/43.png";
import icon44 from "../assets/icons/44.png";
import icon45 from "../assets/icons/45.png";
import icon46 from "../assets/icons/46.png";
import icon47 from "../assets/icons/47.png";
import icon48 from "../assets/icons/48.png";
import icon49 from "../assets/icons/49.png";
import icon50 from "../assets/icons/50.png";
import icon51 from "../assets/icons/51.png";
import icon52 from "../assets/icons/52.png";



const MemoryGame = () => {
  const [gridSize, setGridSize] = useState(4);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [won, setWon] = useState(false);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);


  const [bestTimes, setBestTimes] = useState(() => {
  try {
    const saved = localStorage.getItem("memoryGame_bestTimes");
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
});

  const [showQuitConfirm, setShowQuitConfirm] = useState(false);
  const [showWinDelay, setShowWinDelay] = useState(false);
  const [stars, setStars] = useState([]);
  const timerRef = useRef(null);

  const iconArray = [
  icon1, icon2, icon3, icon4, icon5, icon6, icon7, icon8,
  icon9, icon10, icon11, icon12, icon13, icon14, icon15, icon16,
  icon17, icon18, icon19, icon20, icon21, icon22, icon23, icon24,
  icon25, icon26, icon27, icon28, icon29, icon30, icon31, icon32,
  icon33, icon34, icon35, icon36, icon37, icon38, icon39, icon40,
  icon41, icon42, icon43, icon44, icon45, icon46, icon47, icon48,
  icon49, icon50, icon51, icon52
];

const [clickCounts, setClickCounts] = useState({});
const [lost, setLost] = useState(false);


  // Fonction pour obtenir l'icône par numéro
const getIcon = (number) => {
  const index = ((number - 1) % iconArray.length);
  return iconArray[index];
};

  // Génération d'étoiles
  useEffect(() => {
    const generateStars = () => {
      const newStars = [];
      for (let i = 0; i < 200; i++) {
        newStars.push({
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 2 + 1,
        });
      }
      setStars(newStars);
    };
    generateStars();
  }, []);

///////////////////////////////////////////////
  const handleGridSizeChange = (e) => {
    const size = parseInt(e.target.value);
    if (size >= 4 && size <= 10 && size % 2 === 0) setGridSize(size);
  };

const initializeGame = () => {
  const totalCards = gridSize * gridSize;
  const pairCount = Math.floor(totalCards / 2);
  const numbers = [...Array(pairCount).keys()].map((n) => n + 1);
  const shuffledCards = [...numbers, ...numbers]
    .sort(() => Math.random() - 0.5)
    .slice(0, totalCards)
    .map((number, index) => ({ 
      id: index, 
      number,
      icon: getIcon(number)  // AJOUT : stocke l'icône
    }));

  setCards(shuffledCards);
  setFlipped([]);
  setSolved([]);
  setWon(false);
  setTime(0);
  setShowWinDelay(false);

  setClickCounts({}); 
  setLost(false);        
};
  useEffect(() => {
    if (started) {
      initializeGame();
    }
  }, [gridSize, started]);

useEffect(() => {
  if (!started || won || lost) return;
  timerRef.current = setInterval(() => {
    setTime((t) => t + 1);
  }, 1000);
  return () => clearInterval(timerRef.current);
}, [started, won, lost]);
  // match logic 

  const checkMatch = (secondId) => {
    const [firstId] = flipped;
    if (cards[firstId].number === cards[secondId].number) {
      setSolved([...solved, firstId, secondId]);

      setFlipped([]);
      setDisabled(false);
    } else {
  setTimeout(() => {
    setFlipped([]);
    setDisabled(false);
  }, 1000);
}
  };


// loic du clic

 const handleClick = (id) => {
  if (disabled || won || showWinDelay || lost) return;
  if (solved.includes(id)) return;      
  if (flipped.includes(id)) return;    

  const currentCount = clickCounts[id] || 0;

  if (currentCount >= gridSize+1) {
    setLost(true);
    clearInterval(timerRef.current);
    return;
  }

  setClickCounts((prev) => ({ ...prev, [id]: currentCount + 1 }));

  if (flipped.length === 0) {
    setFlipped([id]);
    return;
  }
  if (flipped.length === 1) {
    setDisabled(true);
    setFlipped([...flipped, id]);
    checkMatch(id);
  }
};
////////////////////niveau
 const nextLevel = () => {
  const newSize = Math.min(gridSize + 2, 10);
  saveBestTime();
  setCards([]);          
  setFlipped([]);
  setSolved([]);
  setWon(false);
  setShowWinDelay(false);
  setTime(0);
  setGridSize(newSize);  // 
};


const retryLevel = () => {
  initializeGame(); // 
};

  //tiiiiiiiiiiime
  const saveBestTime = () => {
    if (time > 0) {
      const key = `grid_${gridSize}`;
      setBestTimes((prev) => ({
        ...prev,
                      
        
        [key]: prev[key] ? Math.min(prev[key], time) : time,
      }));
    }
  };



  useEffect(() => {
  try {
    localStorage.setItem("memoryGame_bestTimes", JSON.stringify(bestTimes));
  } catch {
    
  }
}, [bestTimes]);



  useEffect(() => {
    if (solved.length === cards.length && cards.length > 0 && !showWinDelay && !won) {
      setShowWinDelay(true);

      const timer = setTimeout(() => {
        setWon(true);

        saveBestTime();
        clearInterval(timerRef.current);
        setShowWinDelay(false);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [solved, cards]);



  /// quitter

  const quitGame = () => {
    clearInterval(timerRef.current);
    setStarted(false);
    setShowQuitConfirm(false);
    setGridSize(4);
    setShowWinDelay(false);
  };


  //startt
  const startGame = () => {
    setStarted(true);
    
  };

  const isFlipped = (id) => flipped.includes(id) || solved.includes(id);
  const isSolved = (id) => solved.includes(id);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen p-4 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 25% 20%, #17103B 0%, #060414 65%, #030209 100%)",
        color: "#E6E1F5",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      <style>{`
        @keyframes twinkle {
          0% { opacity: 0.2; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes glowPulse {
          0% {
            filter: drop-shadow(0 0 10px rgba(167, 139, 250, 0.3));
            transform: rotateY(180deg) scale(1);
          }
          100% {
            filter: drop-shadow(0 0 40px rgba(167, 139, 250, 0.8));
            transform: rotateY(180deg) scale(1.05);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes floatUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes softGlow {
          0% { box-shadow: 0 0 20px rgba(196, 181, 253, 0.2); }
          100% { box-shadow: 0 0 50px rgba(196, 181, 253, 0.55); }
        }
        @keyframes softRedGlow {
          0% { box-shadow: 0 0 20px rgba(248, 113, 113, 0.2); }
          100% { box-shadow: 0 0 60px rgba(248, 113, 113, 0.6); }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 0.5; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-floatUp {
          animation: floatUp 0.5s ease-out;
        }
        .animate-softGlow {
          animation: softGlow 1.5s ease-in-out infinite alternate;
        }
        .animate-softRedGlow {
          animation: softRedGlow 1.5s ease-in-out infinite alternate;
          border-radius: 1rem;
        }
      `}</style>

      {/* Étoiles animées */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {stars.map((star, index) => (
          <div
            key={index}
            className="absolute rounded-full"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              background: "white",
              opacity: star.opacity,
              animation: `twinkle ${star.twinkleSpeed}s ease-in-out infinite alternate`,
              boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,0.3)`,
            }}
          />
        ))}
      </div>

      {/* Nébuleuses */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          top: "-20%",
          right: "-20%",
          width: "70vw",
          height: "70vw",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.18) 0%, rgba(124, 58, 237, 0) 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          bottom: "-30%",
          left: "-10%",
          width: "60vw",
          height: "60vw",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(167, 139, 250, 0.10) 0%, rgba(167, 139, 250, 0) 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Planète */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          bottom: "5%",
          right: "5%",
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          background: "radial-gradient(ellipse at 40% 30%, #6D4FA0, #241548)",
          boxShadow: "inset -20px -20px 40px rgba(0,0,0,0.5), 0 0 60px rgba(124,92,191,0.25)",
          opacity: 0.35,
        }}
      >
        <div
          className="absolute rounded-full"
          style={{
            width: "30px",
            height: "30px",
            background: "rgba(196,181,253,0.15)",
            top: "20%",
            left: "10%",
            filter: "blur(10px)",
          }}
        />
      </div>

      <h1
        className="text-2xl font-bold -mt-6 mb-2 relative z-10 text-center tracking-wider"
        style={{
          color: "#F1EEFB",
          textShadow: "0 0 30px rgba(167,139,250,0.5), 0 0 60px rgba(124,58,237,0.2)",
        }}
      >
        🌌 MEMORY GAME 
      </h1>

      {!started ? (
        <div className="relative z-10 flex flex-col items-center gap-6 mt-8">
          <div className="text-center mb-4">
            <div className="flex items-center gap-4 mt-3 justify-center">
              <label className="text-sm" style={{ color: "#B3A9E8" }}>
             
              </label>
             
            </div>
          </div>

          <button
            onClick={startGame}
            className="px-10 py-4 text-lg font-bold rounded-full transition-all duration-300 relative overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
              color: "#F1EEFB",
              boxShadow: "0 0 40px rgba(139,92,246,0.45)",
            }}
          >
            <span className="relative z-10">🚀 Lancer la mission</span>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "linear-gradient(135deg, #A78BFA, #7C3AED)",
                borderRadius: "inherit",
              }}
            />
          </button>
        </div>
      ) : (
        <>
          {/* Score et temps */}
          <div className="relative z-10 flex items-center justify-center mb-3">
            <div
              className="flex items-center gap-4 px-5 py-2 rounded-full text-sm"
              style={{
                background: "rgba(30,22,66,0.45)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(167,139,250,0.25)",
              }}
            >
              <span style={{ color: "#B3A9E8" }}>
                📡 {gridSize}×{gridSize}
              </span>
              <span style={{ color: "#C4B5FD" }}>⏱ {formatTime(time)}</span>

     
              {bestTimes[`grid_${gridSize}`] && (
                <span style={{ color: "#DDD6FE" }}>
                  🏆 {formatTime(bestTimes[`grid_${gridSize}`])}
                </span>
              )}

              
            </div>
          </div>

          {/* Grille */}
         <div
  className="relative z-10 grid gap-3 mb-4"
  style={{
    gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
    width: `min(100%, ${Math.min(gridSize * 5.5, 35)}rem)`,
  }}
>
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => handleClick(card.id)}
                className="aspect-square transition-transform hover:scale-105"
                style={{ perspective: "1000px", cursor: "pointer" }}
              >
                <div
                   className={`relative w-full h-full ${won ? "animate-softGlow" : ""} ${lost ? "animate-softRedGlow" : ""}`}
                  style={{
                    transformStyle: "preserve-3d",
                    transition: "transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1)",
                    transform: isFlipped(card.id) ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  <div
                    className="absolute inset-0 flex items-center justify-center rounded-xl text-2xl"
                    style={{
                      backfaceVisibility: "hidden",
                      background: "linear-gradient(145deg, #201A46, #100B26)",
                      border: "1px solid rgba(167,139,250,0.25)",
                      color: "rgba(196,181,253,0.35)",
                      boxShadow: "inset 0 0 30px rgba(139,127,214,0.06)",
                    }}
                  >
                    ✦
                  </div>
                  <div
                    className="absolute inset-0 flex items-center justify-center rounded-xl text-xl font-bold"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      background: isSolved(card.id)
                        ? won
                          ? "linear-gradient(145deg, #DDD6FE, #7C3AED)"
                          : "linear-gradient(145deg, #A78BFA, #7C3AED)"
                        : "linear-gradient(145deg, #8B7FD6, #5B3FA6)",
                      color: isSolved(card.id) ? "#1E1642" : "#fff",
                      boxShadow: isSolved(card.id)
                        ? won
                          ? "0 0 30px rgba(196,181,253,0.55)"
                          : "0 0 20px rgba(167,139,250,0.35)"
                        : "0 0 20px rgba(139,127,214,0.25)",
                    }}
                  >
                     <img 
    src={card.icon} 
    alt={`Icon ${card.number}`}
    className="w-full h-full object-contain select-none"
    draggable="false"
    style={{
      filter: isSolved(card.id) ? "brightness(0.9)" : "brightness(1)",
      maxWidth: "80%",
      maxHeight: "80%"
    }}
  />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message de victoire */}
          {won && (
            <div className="relative z-20 flex flex-col items-center gap-4 w-full max-w-md animate-fadeIn">
              <div className="text-center">
                <div
                  className="text-3xl mb-2"
                  style={{ animation: "starTwinkle 1.3s ease-in-out infinite" }}
                >
                  ✨ 🌟 ✨
                </div>
                <div
                  className="text-2xl font-bold"
                  style={{
                    background: "linear-gradient(90deg, #DDD6FE, #7C3AED)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textShadow: "0 0 30px rgba(167,139,250,0.35)",
                  }}
                >
                  Mission accomplie !

                   <div
        className="text-lg mt-2"
        style={{ color: "#DDD6FE" }}
      >
        ⏱ Temps : {formatTime(time)}
      </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={nextLevel}
                  disabled={gridSize >= 10}
                  className="px-6 py-2.5 rounded-full font-semibold transition-all"
                  style={{
                    background:
                      gridSize >= 10
                        ? "rgba(124,92,191,0.2)"
                        : "linear-gradient(135deg, #8B5CF6, #6D28D9)",
                    color: "#F1EEFB",
                    cursor: gridSize >= 10 ? "not-allowed" : "pointer",
                    opacity: gridSize >= 10 ? 0.5 : 1,
                  }}
                >
                  {gridSize >= 10 ? "🚀 Frontière atteinte" : "Niveau suivant "}
                </button>
                <button
                  onClick={quitGame}
                  className="px-6 py-2.5 rounded-full font-semibold transition-colors"
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(230,225,245,0.25)",
                    color: "#E6E1F5",
                  }}
                >
                  Quitter
                </button>
              </div>
            </div>
          )}



          {/*lost*/}
{lost && (
  <div className="relative z-20 flex flex-col items-center gap-4 w-full max-w-md animate-fadeIn">
    <div className="text-center">
    
      <div
        className="text-2xl font-bold"
        style={{
          background: "linear-gradient(90deg, #FCA5A5, #DC2626)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Mission échouée
      </div>
      <p className="text-sm mt-2" style={{ color: "#B3A9E8" }}>
        la carte a dépassé sa limite de {gridSize+1} clics.
      </p>
    </div>
    <div className="flex gap-3">
      <button
        onClick={retryLevel}
        className="px-6 py-2.5 rounded-full font-semibold transition-all"
        style={{
          background: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
          color: "#F1EEFB",
        }}
      >
        Réessayer
      </button>
      <button
        onClick={quitGame}
        className="px-6 py-2.5 rounded-full font-semibold transition-colors"
        style={{
          background: "transparent",
          border: "1px solid rgba(230,225,245,0.25)",
          color: "#E6E1F5",
        }}
      >
        Quitter
      </button>
    </div>
  </div>
)}




          {/* Confirmation de quitter */}
          {showQuitConfirm && (
            <div
              className="fixed inset-0 z-40 flex items-center justify-center p-4"
              style={{
                background: "rgba(2,0,16,0.7)",
                backdropFilter: "blur(4px)",
              }}
            >
              <div
                className="rounded-2xl px-8 py-8 max-w-sm w-full text-center"
                style={{
                  background: "linear-gradient(160deg, #1E1642, #0B0620)",
                  border: "1px solid rgba(167,139,250,0.25)",
                }}
              >
                <div className="text-4xl mb-4">⚠️</div>
                <h3 className="text-xl font-bold mb-2">Abandonner la mission ?</h3>
                <p className="text-sm mb-6" style={{ color: "#B3A9E8" }}>
                  Votre progression sera perdue.
                </p>
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={quitGame}
                    className="px-6 py-2.5 rounded-full font-semibold"
                    style={{
                      background: "linear-gradient(135deg, #DC2626, #991B1B)",
                      color: "#F1EEFB",
                    }}
                  >
                    Confirmer
                  </button>
                  <button
                    onClick={() => setShowQuitConfirm(false)}
                    className="px-6 py-2.5 rounded-full font-semibold"
                    style={{
                      background: "transparent",
                      border: "1px solid rgba(230,225,245,0.25)",
                      color: "#E6E1F5",
                    }}
                  >
                    Annuler
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}


       <footer
        className="relative z-10 mt-9 text-sm"
        style={{ color: "#B3A9E8", opacity: 0.7 }}
      >
        Made with <span style={{ color: "#A78BFA" }}>♥</span> by Lydia
      </footer>
    </div>
  );
};

export default MemoryGame;