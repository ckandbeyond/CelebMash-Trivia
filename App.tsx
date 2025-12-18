
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, RoundData, GameStats, Celebrity } from './types';
import { CELEBRITIES, FUN_LOADING_MESSAGES } from './constants';
import { generateMashupImage } from './services/geminiService';
import { Button, CelebrityCard } from './components/GameUI';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [stats, setStats] = useState<GameStats>({ score: 0, roundsPlayed: 0, streak: 0 });
  const [roundData, setRoundData] = useState<RoundData | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loadingMessage, setLoadingMessage] = useState<string>(FUN_LOADING_MESSAGES[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [roundResult, setRoundResult] = useState<'correct' | 'incorrect' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isImageFullscreen, setIsImageFullscreen] = useState(false);
  const [showResultOverlay, setShowResultOverlay] = useState(false);

  // Handle loading message rotation
  useEffect(() => {
    let interval: number;
    if (gameState === GameState.LOADING) {
      interval = window.setInterval(() => {
        setLoadingMessage(FUN_LOADING_MESSAGES[Math.floor(Math.random() * FUN_LOADING_MESSAGES.length)]);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  // Handle result overlay timer
  useEffect(() => {
    if (roundResult) {
      setShowResultOverlay(true);
      const timer = setTimeout(() => {
        setShowResultOverlay(false);
      }, 4000);
      return () => clearTimeout(timer);
    } else {
      setShowResultOverlay(false);
    }
  }, [roundResult]);

  const startNewRound = useCallback(async () => {
    setGameState(GameState.LOADING);
    setSelectedIds([]);
    setRoundResult(null);
    setErrorMsg('');
    setIsImageFullscreen(false);
    setShowResultOverlay(false);

    try {
      // Pick 2 distinct celebrities
      const shuffled = [...CELEBRITIES].sort(() => 0.5 - Math.random());
      const parentA = shuffled[0];
      const parentB = shuffled[1];

      // Pick 6 distractors (total 8 options)
      const distractors = shuffled.slice(2, 8);
      const options = [...distractors, parentA, parentB].sort(() => 0.5 - Math.random());

      const imageUrl = await generateMashupImage(parentA, parentB);

      setRoundData({
        parentA,
        parentB,
        generatedImageUrl: imageUrl,
        options
      });
      setGameState(GameState.PLAYING);
    } catch (e: any) {
      console.error(e);
      let message = "Failed to generate the mashup. The AI might be taking a nap. Try again!";
      // Check for safety related errors
      if (e.message && (e.message.includes("safety") || e.message.includes("blocked") || e.message.includes("refused"))) {
        message = "Safety filters blocked this combination. Please try again (we'll pick new parents)!";
      } else if (e.message) {
        message = e.message;
      }
      
      setErrorMsg(message);
      setGameState(GameState.ERROR);
    }
  }, []);

  const handleCardClick = (id: string) => {
    if (roundResult !== null) return; // Game over for this round

    if (selectedIds.includes(id)) {
      setSelectedIds(prev => prev.filter(item => item !== id));
    } else {
      if (selectedIds.length < 2) {
        setSelectedIds(prev => [...prev, id]);
      }
    }
  };

  const handleSubmit = () => {
    if (!roundData || selectedIds.length !== 2) return;

    setIsSubmitting(true);
    
    // Check correctness
    const targetIds = [roundData.parentA.id, roundData.parentB.id];
    // Check if every selected id is in targetIds
    const isCorrect = selectedIds.every(id => targetIds.includes(id));

    setRoundResult(isCorrect ? 'correct' : 'incorrect');

    setStats(prev => ({
      score: isCorrect ? prev.score + 100 + (prev.streak * 10) : prev.score,
      roundsPlayed: prev.roundsPlayed + 1,
      streak: isCorrect ? prev.streak + 1 : 0
    }));

    setIsSubmitting(false);
  };

  // --- RENDER HELPERS ---

  const renderStartScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] p-6 text-center max-w-2xl mx-auto animate-fadeIn overflow-y-auto">
      <div className="mb-8 relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full blur opacity-75"></div>
        <div className="relative bg-slate-900 rounded-full p-6 ring-1 ring-slate-700">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-fuchsia-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
        </div>
      </div>
      <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-300 to-white mb-6">
        CelebMash
      </h1>
      <p className="text-xl text-slate-400 mb-12 max-w-lg">
        The AI has raided the DNA bank. We've combined two celebrities into one new face.
        <br/><span className="text-fuchsia-400 font-semibold">Can you guess the parents?</span>
      </p>
      <Button onClick={startNewRound} className="text-xl px-12 py-4 h-16">
        Start Game
      </Button>
      <div className="mt-8 text-sm text-slate-500">
        Powered by Google Gemini 2.5 Flash Image
      </div>
    </div>
  );

  const renderLoadingScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] p-6 text-center">
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-700 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-t-fuchsia-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Generating Face</h2>
      <p className="text-slate-400 animate-pulse">{loadingMessage}</p>
    </div>
  );

  const renderErrorScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] p-6 text-center">
      <div className="bg-red-500/10 p-6 rounded-2xl border border-red-500/20 mb-6 max-w-md">
        <h2 className="text-2xl font-bold text-red-400 mb-2">Oops!</h2>
        <p className="text-slate-300">{errorMsg}</p>
      </div>
      <Button onClick={startNewRound} className="h-12">Try Again</Button>
    </div>
  );

  const renderGameScreen = () => {
    if (!roundData) return null;

    const isGameOver = roundResult !== null;

    return (
      <div className="h-[100dvh] w-full flex flex-col overflow-hidden bg-slate-900">
        {/* Header Stats - Compact */}
        <div className="shrink-0 w-full max-w-7xl mx-auto p-2 lg:p-4 z-10">
          <div className="glass-panel p-2 lg:p-4 rounded-xl flex justify-between items-center shadow-lg">
             <div className="flex flex-col">
                 <span className="text-[10px] lg:text-xs text-slate-400 uppercase tracking-wider">Score</span>
                 <span className="text-xl lg:text-2xl font-bold font-mono leading-none">{stats.score}</span>
             </div>
             <div className="flex items-center gap-2">
                 <span className="text-sm font-bold text-slate-300 hidden md:inline">CelebMash</span>
             </div>
             <div className="flex flex-col items-end">
                 <span className="text-[10px] lg:text-xs text-slate-400 uppercase tracking-wider">Streak</span>
                 <div className="flex items-center gap-1">
                   <span className="text-xl lg:text-2xl font-bold font-mono text-fuchsia-400 leading-none">{stats.streak}</span>
                   <span className="text-lg">🔥</span>
                 </div>
             </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row items-center justify-center w-full max-w-7xl mx-auto p-2 lg:p-6 gap-2 lg:gap-8 min-h-0">
          
          {/* Image Column - Flexible but constrained */}
          <div className="flex-shrink-0 lg:flex-shrink w-full lg:w-1/2 h-[40vh] lg:h-full max-h-[50vh] lg:max-h-[700px] flex flex-col items-center justify-center relative">
               <div 
                 className="relative h-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-800 cursor-zoom-in group"
                 onClick={() => setIsImageFullscreen(true)}
               >
                  <img 
                    src={roundData.generatedImageUrl} 
                    alt="Mashup" 
                    className="w-full h-full object-cover" 
                  />
                  {/* ID Badge */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 flex justify-between items-end">
                    <span className="text-white/60 text-[10px] font-mono">ID: GEN-2.5-FLASH</span>
                    <div className="bg-black/50 p-1.5 rounded-full text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                      </svg>
                    </div>
                  </div>

                  {/* Result Overlay - Placed OVER the image to save space */}
                  {isGameOver && showResultOverlay && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-20 animate-fadeIn cursor-default" onClick={(e) => e.stopPropagation()}>
                      <div className={`
                        mx-8 p-6 rounded-2xl text-center border shadow-2xl backdrop-blur-md transform transition-all
                        ${roundResult === 'correct' ? 'bg-green-900/90 border-green-500' : 'bg-red-900/90 border-red-500'}
                      `}>
                        <h3 className={`text-3xl font-bold mb-3 ${roundResult === 'correct' ? 'text-green-300' : 'text-red-300'}`}>
                          {roundResult === 'correct' ? 'MATCH!' : 'MISMATCH'}
                        </h3>
                        <p className="text-white text-sm lg:text-base">
                          Parents:<br/>
                          <span className="font-bold text-xl block mt-2">{roundData.parentA.name}</span>
                          <span className="text-slate-400 text-xs uppercase tracking-widest">+</span>
                          <span className="font-bold text-xl block mb-2">{roundData.parentB.name}</span>
                        </p>
                      </div>
                    </div>
                  )}
               </div>
          </div>

          {/* Options Column - Scrollable list */}
          <div className="flex-1 lg:h-full w-full lg:w-1/2 flex flex-col min-h-0">
            <div className="flex-1 flex flex-col justify-center overflow-y-auto lg:overflow-visible px-1 no-scrollbar">
                <h3 className="text-sm lg:text-xl text-slate-300 mb-2 lg:mb-4 text-center lg:text-left shrink-0">
                  Select <strong className="text-white">2</strong> potential parents:
                </h3>
                
                <div className="grid grid-cols-2 gap-2 lg:gap-3 mb-2 lg:mb-8 shrink-0">
                  {roundData.options.map(celeb => {
                    let isCorrect = null;
                    if (isGameOver) {
                      const isParent = celeb.id === roundData.parentA.id || celeb.id === roundData.parentB.id;
                      isCorrect = isParent;
                    }

                    return (
                      <CelebrityCard
                        key={celeb.id}
                        celebrity={celeb}
                        selected={selectedIds.includes(celeb.id)}
                        disabled={isGameOver}
                        isCorrect={isCorrect}
                        onClick={() => handleCardClick(celeb.id)}
                      />
                    );
                  })}
                </div>
            </div>

            {/* Action Button Area - Fixed at bottom of column */}
            <div className="shrink-0 py-2 flex justify-center">
               {!isGameOver ? (
                <Button 
                  onClick={handleSubmit} 
                  disabled={selectedIds.length !== 2 || isSubmitting}
                  className={`w-full max-w-sm py-3 lg:py-4 h-12 lg:h-14 text-sm lg:text-lg ${selectedIds.length !== 2 ? 'opacity-50' : ''}`}
                >
                  {isSubmitting ? 'Analyzing...' : 'Confirm Analysis'}
                </Button>
              ) : (
                <Button 
                  onClick={startNewRound}
                  variant="secondary"
                  className="w-full max-w-sm py-3 lg:py-4 h-12 lg:h-14 text-sm lg:text-lg"
                >
                  Next Specimen &rarr;
                </Button>
              )}
            </div>
          </div>
        </div>
        
        {/* Fullscreen Modal */}
        {isImageFullscreen && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 animate-fadeIn backdrop-blur-sm"
            onClick={() => setIsImageFullscreen(false)}
          >
             <button 
               className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors z-50"
               onClick={() => setIsImageFullscreen(false)}
             >
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
               </svg>
             </button>
             <div className="relative w-full h-full p-4 flex items-center justify-center">
                <img 
                  src={roundData.generatedImageUrl} 
                  alt="Mashup Fullscreen" 
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" 
                />
             </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-slate-900 text-slate-50 selection:bg-fuchsia-500 selection:text-white overflow-hidden">
      {gameState === GameState.START && renderStartScreen()}
      {gameState === GameState.LOADING && renderLoadingScreen()}
      {gameState === GameState.PLAYING && renderGameScreen()}
      {gameState === GameState.ERROR && renderErrorScreen()}
    </div>
  );
};

export default App;
